import { Fragment, useRef, useState } from 'react';
import { RATING, Setting } from '../../../const';
import { fetchPostCommentsAction } from '../../../store/api-actions/comments-actions';
import { activeSelectors } from '../../../store/slices/active-slice';
import { useAppDispatch, useAppSelector } from '../../../hooks/store';
import toast from 'react-hot-toast';

const INITIAL = {
  rating: 0,
  review: '',
};

const isValidReview = ({ rating, review }: typeof INITIAL) =>
  Boolean(
    review.length >= Setting.ReviewMin &&
      review.length <= Setting.ReviewMax &&
      rating
  );

export function NewReview() {
  const [reviewForm, setReviewForm] = useState(INITIAL);
  const [isFormDisabled, setFormDisabled] = useState(false);
  const id = useAppSelector(activeSelectors.activeOfferId);

  const formRef = useRef<HTMLFormElement>(null);

  const dispatch = useAppDispatch();

  const handleError = () => {
    setFormDisabled(false);
    return 'Error send review';
  };

  const handleSuccess = () => {
    formRef.current?.reset();
    setReviewForm(INITIAL);
    setFormDisabled(false);
    return 'Review send successfully';
  };

  const isValid = isValidReview(reviewForm);

  const handleFormSubmit = (evt: React.FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    setFormDisabled(true);

    toast.promise(
      dispatch(
        fetchPostCommentsAction({
          offerId: id,
          comment: reviewForm.review,
          rating: reviewForm.rating,
        })
      ).unwrap(),
      {
        loading: 'Sending...',
        error: handleError,
        success: handleSuccess,
      }
    );
  };

  return (
    <form
      className="reviews__form form"
      action="#"
      method="post"
      onSubmit={handleFormSubmit}
      ref={formRef}
    >
      <label className="reviews__label form__label" htmlFor="review">
        Your review
      </label>
      <div className="reviews__rating-form form__rating">
        {RATING.map((star) => (
          <Fragment key={star.value}>
            <input
              className="form__rating-input visually-hidden"
              name="rating"
              value={star.value}
              checked={reviewForm.rating === Number(star.value)}
              onChange={() => setReviewForm((previous) => ({ ...previous, rating: Number(star.value) }))}
              id={`${star.value}-stars`}
              type="radio"
              disabled={isFormDisabled}
            />
            <label
              htmlFor={`${star.value}-stars`}
              className="reviews__rating-label form__rating-label"
              title={star.text}
            >
              <svg className="form__star-image" width={37} height={33}>
                <use xlinkHref="#icon-star" />
              </svg>
            </label>
          </Fragment>
        ))}
      </div>
      <textarea
        onChange={(event) => setReviewForm((previous) => ({ ...previous, review: event.target.value }))}
        value={reviewForm.review}
        className="reviews__textarea form__textarea"
        id="review"
        name="review"
        placeholder="Tell how was your stay, what you like and what can be improved"
        disabled={isFormDisabled}
      />
      <div className="reviews__button-wrapper">
        <p className="reviews__help">
          To submit review please make sure to set{' '}
          <span className="reviews__star">rating</span> and describe your stay
          with at least <b className="reviews__text-amount">50 characters</b>.
        </p>
        <button
          className="reviews__submit form__submit button"
          type="submit"
          disabled={!isValid || isFormDisabled}
        >
          Submit
        </button>
      </div>
    </form>
  );
}
