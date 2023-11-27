import { useCallback } from "react";
import { Formik, Form, useField } from "formik";
import {
  Box,
  Text,
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
  FormErrorMessage,
} from "@chakra-ui/react";
import Error from "../Error";
import { post } from "../../api";
import useSWRMutation from "swr/mutation";
import * as Yup from "yup";

export default function LesgeverForm({ groepen }) {
  const { trigger: saveLesgever, error: saveError } = useSWRMutation(
    "lesgevers",
    post
  );

  const onSubmit = useCallback(
    async (data) => {
      await saveLesgever(data);
    },
    [saveLesgever]
  );

  const TextInput = ({ label, ...values }) => {
    const [field, meta] = useField(values);
    return (
      <>
        <FormLabel htmlFor={values.id || values.name}>{label}</FormLabel>
        <Input {...field} {...values} />
        {meta.touched && meta.error ? (
          <FormErrorMessage>{meta.error}</FormErrorMessage>
        ) : null}
      </>
    );
  };

  const SelectInput = ({ label, ...values }) => {
    const [field, meta] = useField(values);
    return (
      <div>
        <label htmlFor={values.id || values.name}>{label}</label>
        <select {...field} {...values} />
        {meta.touched && meta.error ? (
          <div className="error">{meta.error}</div>
        ) : null}
      </div>
    );
  };

  return (
    <Box>
      <Formik
        initialValues={{
          naam: "",
          groep_id: "",
          geboortedatum: "",
          type: "",
          aanwezigheidspercentage: "",
          diploma: "",
          email: "",
          GSM: "",
        }}
        validationSchema={Yup.object({
          naam: Yup.string().required("Verplicht"),
          groep_id: Yup.string().required("Verplicht"),
          geboortedatum: Yup.string().required("Verplicht"),
          type: Yup.string().required("Verplicht"),
          aanwezigheidspercentage: Yup.string().required("Verplicht"),
          diploma: Yup.string().required("Verplicht"),
          email: Yup.string().required("Verplicht"),
          GSM: Yup.string().required("Verplicht"),
        })}
        onSubmit={(values, { setSubmitting }) => {
          setTimeout(() => {
            alert(JSON.stringify(values, null, 2));
            setSubmitting(false);
          }, 400);
        }}
      >
        <Form>
          <TextInput label="Naam" name="naam" type="text" placeholder="Naam" />
          <SelectInput label="Groepen" name="groep_id">
            {groepen.map((groep) => (
              <option key={groep.groep_id} value={groep.groep_id}>
                {groep.groep_naam}
              </option>
            ))}
          </SelectInput>
          <Button type="submit">Submit</Button>
        </Form>
      </Formik>
    </Box>
  );
}
