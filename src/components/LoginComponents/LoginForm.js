import React, { useState } from "react";
import styles from "./LoginForm.module.css";
import { Formik, Form, Field, ErrorMessage } from "formik";
import InputBox from "../../widgets/Inputbox/FormInputBox";
import LoginButton from "../../widgets/Button/LoginButton";
import Checkbox from "../../widgets/Checkbox/Checkbox";
import loginValidationSchema from "../loginValidationSchema";
import { NavLink, useNavigate } from "react-router-dom";
import { encryptAndManipulate } from "../encryptPassword";
import { loginSubmit } from "../../api/loginquery";
import PasswordInputBox from "../../widgets/Inputbox/PasswordInputBox";

const LoginForm = () => {
  const navigate = useNavigate();

  const loginInitialValues = {
    emailId: "",
    password: "",
  };

  const [serverErrors, setServerErrors] = useState({
    emailId: null,
    password: null,
    general: null,
  });

  const handleLoginSubmit = async (values, { setSubmitting }) => {
    try {
      const { emailId, password } = values;

      const encryptedPassword = encryptAndManipulate(password, 1);
      const payload = { emailId, password: encryptedPassword };

      const data = await loginSubmit(payload);

      if (data === "Successfull login") {
        setServerErrors({ emailId: null, password: null, general: null });
        navigate("/scopes");
      } else if (data === "Password Incorrect") {
        setServerErrors((prev) => ({ ...prev, password: "Incorrect password" }));
      } else if (data === "User is not active") {
        setServerErrors((prev) => ({ ...prev, general: "User is not active" }));
      } else if (data === "Email is not existed") {
        setServerErrors((prev) => ({ ...prev, emailId: "Email does not exist" }));
      } else {
        setServerErrors((prev) => ({ ...prev, general: "Login failed. Please try again." }));
      }
    } catch (err) {
      setServerErrors((prev) => ({ ...prev, general: "Something went wrong. Try again." }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={loginInitialValues}
      validationSchema={loginValidationSchema}
      onSubmit={handleLoginSubmit}
      validateOnBlur={true}
      validateOnChange={false}
    >
      {({ isSubmitting, values, errors, touched }) => {
        const isEmailValid = values.emailId && !errors.emailId && touched.emailId;
        const isPasswordValid = values.password && !errors.password && touched.password;

        const isEmailTouchedWithInput = touched.emailId && values.emailId?.length > 0;
        const isPasswordTouchedWithInput = touched.password && values.password?.length > 0;

        const isFormValid =
          (isEmailValid && isPasswordTouchedWithInput) ||
          (isPasswordValid && isEmailTouchedWithInput);

        return (
          <Form className={styles.loginpageform}>
            <div className={styles.login_form_fields}>
              {/* Email (keeps InputBox) */}
              <Field
                name="emailId"
                type="email"
                placeholder="Enter Email Id"
                label="Email Id"
                component={InputBox}
              />
              <ErrorMessage name="emailId" component="div" className={styles.error} />
              {serverErrors.emailId && <div className={styles.error}>{serverErrors.emailId}</div>}

              {/* Password using PasswordInputBox */}
              <Field name="password">
                {({ field, meta }) => (
                  <>
                    <PasswordInputBox
                      name={field.name}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      placeholder="Enter Password"
                      isInputBoxTouched={meta.touched}
                      error={meta.touched && !!meta.error}
                      success={meta.touched && !meta.error}
                    />
                  </>
                )}
              </Field>
              <ErrorMessage name="password" component="div" className={styles.error} />
              {serverErrors.password && (
                <div className={styles.error}>{serverErrors.password}</div>
              )}
            </div>

            <div className={styles.login_remember_reset}>
              <Checkbox name="rememberme" label="Remember Me" />
              <NavLink className={styles.resetRoute} to="/login/emailrequest">
                Reset Password
              </NavLink>
            </div>

            {serverErrors.general && (
              <div className={styles.login_result}>{serverErrors.general}</div>
            )}

            <LoginButton
              buttonName="Login"
              initialStage={!isFormValid && !isSubmitting}
              loadingStage={isSubmitting}
              proceedStage={isFormValid && !isSubmitting}
            />
          </Form>
        );
      }}
    </Formik>
  );
};

export default LoginForm;
