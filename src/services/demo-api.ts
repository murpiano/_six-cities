import seed from './demo-offers.json';
import { demoAdapter, readSaved, save } from './demo-storage';
import { FullOffer } from '../types/offer-type';
import { Comment } from '../types/comment-type';

const user = { name: 'Demo guest', email: 'guest@example.com', token: 'demo', avatarUrl: 'img/avatar.svg', isPro: false };
const key = 'six-cities-demo-';
export const adapter = demoAdapter((url, method, body) => {
  const favorites = readSaved<string[]>(`${key}favorites`, []);
  const offers = (seed as FullOffer[]).map((offer) => ({ ...offer, isFavorite: favorites.includes(offer.id) }));
  const [, route, id, action] = url.split('/');
  if (route === 'login') {
    if (method === 'post') {
      save(`${key}session`, true); return user;
    }
    if (!readSaved(`${key}session`, false)) {
      throw new Error('Sign in to the demo');
    }
    return user;
  }
  if (route === 'logout') {
    save(`${key}session`, false); return {};
  }
  if (route === 'offers') {
    if (!id) {
      return offers;
    }
    const offer = offers.find((item) => item.id === id);
    if (!offer) {
      throw new Error('Offer not found');
    }
    return action === 'nearby' ? offers.filter((item) => item.city.name === offer.city.name && item.id !== id).slice(0, 3) : offer;
  }
  if (!readSaved(`${key}session`, false) && (route === 'favorite' || method === 'post')) {
    throw new Error('Sign in to the demo');
  }
  if (route === 'favorite') {
    if (method === 'get') {
      return offers.filter((offer) => offer.isFavorite);
    }
    const offer = offers.find((item) => item.id === id);
    if (!offer) {
      throw new Error('Offer not found');
    }
    const next = favorites.filter((item) => item !== id);
    if (action === '1') {
      next.push(id);
    }
    save(`${key}favorites`, next);
    return { ...offer, isFavorite: action === '1' };
  }
  if (route === 'comments') {
    const comments = readSaved<Comment[]>(`${key}comments-${id}`, []);
    if (method === 'get') {
      return comments;
    }
    const comment = String(body.comment || '').trim();
    const rating = Number(body.rating);
    if (comment.length < 50 || comment.length > 300 || rating < 1 || rating > 5) {
      throw new Error('Check the review and rating');
    }
    const review = { id: crypto.randomUUID(), date: new Date().toISOString(), user, comment, rating };
    save(`${key}comments-${id}`, [...comments, review]);
    return review;
  }
  throw new Error('Unknown demo request');
});
