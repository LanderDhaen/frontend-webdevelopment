import { useCallback } from "react";
import { Formik, Form, useField } from "formik";
import { Box, Button, FormLabel, Input, Select } from "@chakra-ui/react";
import { post } from "../../api";
import useSWRMutation from "swr/mutation";
import * as Yup from "yup";

export default function LesgeverForm({ groepen }) {
  const { trigger: saveLesgever, error: saveError } = useSWRMutation(
    "lesgevers",
    post
  );

  console.log(saveError);

  const onCreate = useCallback(
    async (data) => {
      data.geboortedatum = new Date(data.geboortedatum).toISOString();
      await saveLesgever(data);
    },
    [saveLesgever]
  );

  const TextInput = ({ label, ...values }) => {
    const [field, meta] = useField(values);
    return (
      <>
        <FormLabel ml={2} htmlFor={values.id || values.name}>
          {label}
        </FormLabel>
        <Input {...field} {...values} />
        {meta.touched && meta.error ? (
          <div className="error">{meta.error}</div>
        ) : null}
      </>
    );
  };

  const SelectInput = ({ label, ...values }) => {
    const [field, meta] = useField(values);
    return (
      <>
        <FormLabel ml={2} htmlFor={values.id || values.name}>
          {label}
        </FormLabel>
        <Select {...field} {...values} />
        {meta.touched && meta.error ? (
          <div className="error">{meta.error}</div>
        ) : null}
      </>
    );
  };

  return (
    <Box>
      <Formik
        initialValues={{
          lesgever_naam: "",
          groep_id: "",
          geboortedatum: "",
          type: "",
          aanwezigheidspercentage: "",
          diploma: "",
          email: "",
          GSM: "",
          password: "",
          imageURL: "",
        }}
        validationSchema={Yup.object({
          lesgever_naam: Yup.string().required("Verplicht"),
          groep_id: Yup.number().required("Verplicht"),
          geboortedatum: Yup.date().required("Verplicht"),
          type: Yup.string().required("Verplicht"),
          aanwezigheidspercentage: Yup.number().required("Verplicht"),
          diploma: Yup.string().required("Verplicht"),
          email: Yup.string().required("Verplicht"),
          GSM: Yup.string().required("Verplicht"),
          password: Yup.string().required("Verplicht"),
        })}
        onSubmit={(values, { setSubmitting }) => {
          setTimeout(() => {
            onCreate(values);
            setSubmitting(false);
          }, 400);
        }}
      >
        <Form>
          <TextInput
            label="Naam"
            name="lesgever_naam"
            type="text"
            placeholder="Naam"
          />
          <SelectInput label="Groepen" name="groep_id">
            {groepen.map((groep) => (
              <option key={groep.groep_id} value={groep.groep_id}>
                {groep.groep_naam}
              </option>
            ))}
          </SelectInput>
          <TextInput
            label="Geboortedatum"
            name="geboortedatum"
            type="date"
            placeholder="Geboortedatum"
          />
          <TextInput
            label="Type"
            name="type"
            type="text"
            placeholder="Type Lesgever"
          />
          <TextInput
            label="Aanwezigheidspercentage"
            name="aanwezigheidspercentage"
            type="number"
            placeholder="Aanwezigheidspercentage"
          />
          <TextInput
            label="Diploma"
            name="diploma"
            type="text"
            placeholder="Diploma"
          />
          <TextInput
            label="Email"
            name="email"
            type="email"
            placeholder="Email"
          />
          <TextInput label="GSM" name="GSM" type="text" placeholder="GSM" />
          <TextInput
            label="Wachtwoord"
            name="password"
            type="text"
            placeholder="Wachtwoord"
          />
          <TextInput
            label="ImageURL"
            name="imageURL"
            type="text"
            placeholder="ImageURL"
          />
          <Button mt={2} type="submit">
            Lesgever toevoegen
          </Button>
        </Form>
      </Formik>
    </Box>
  );
}
