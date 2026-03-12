'use client';

import { Formik, Form, Field, ErrorMessage, FormikHelpers } from 'formik';
import * as Yup from 'yup';
import DatePicker from 'react-datepicker';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import 'react-datepicker/dist/react-datepicker.css';
import css from './BookOrder.module.css';

interface FormValues {
  name: string;
  email: string;
  bookingDate: Date | null;
  comment: string;
}

const BookingSchema = Yup.object().shape({
  name: Yup.string().required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  bookingDate: Yup.date().nullable().required('Required'),
});

const initialValues: FormValues = {
  name: '',
  email: '',
  bookingDate: null,
  comment: '',
};

export default function BookForm() {
  const router = useRouter();
  const handleSubmit = async (values: FormValues, { resetForm }: FormikHelpers<FormValues>) => {
    toast.success(
      'Car successfully booked! Our manager will contact you soon. Redirected to catalog page...',
      {
        duration: 2500,
      }
    );
    resetForm();
    setTimeout(() => {
      router.push('/catalog');
    }, 2500);
  };

  return (
    <div className={css.formBox}>
      <h3 className={css.formTitle}>Book your car now</h3>
      <p className={css.formSubtitle}>Stay connected! We are always ready to help you.</p>

      <Formik
        initialValues={initialValues}
        validationSchema={BookingSchema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue, isSubmitting }) => (
          <Form className={css.form}>
            <div className={css.fieldWrapper}>
              <Field type="text" name="name" placeholder="Name*" className={css.input} />
              <ErrorMessage name="name" component="div" className={css.error} />
            </div>

            <div className={css.fieldWrapper}>
              <Field type="email" name="email" placeholder="Email*" className={css.input} />
              <ErrorMessage name="email" component="div" className={css.error} />
            </div>

            <div className={css.fieldWrapper}>
              <DatePicker
                selected={values.bookingDate}
                onChange={(date: Date | null) => setFieldValue('bookingDate', date)}
                placeholderText="Booking date"
                minDate={new Date()} // ЗАБОРОНА МИНУЛИХ ДАТ
                dateFormat="dd/MM/yyyy"
                className={css.input} // Використовуємо твій існуючий клас
                calendarClassName={css.customCalendar} // Клас для стилізації вікна
                autoComplete="off"
              />
              <ErrorMessage name="bookingDate" component="div" className={css.error} />
            </div>

            <Field as="textarea" name="comment" placeholder="Comment" className={css.textarea} />

            <button type="submit" disabled={isSubmitting} className={css.submitBtn}>
              Send
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
