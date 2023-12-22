import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, useField } from "formik";
import { Box, Button, FormLabel, Input, Select } from "@chakra-ui/react";
import { post } from "../../api";
import useSWRMutation from "swr/mutation";
import * as Yup from "yup";

export default function LesgeverForm({ groepen }) {
  const navigate = useNavigate();
  const { trigger: saveLesgever, error: saveError } = useSWRMutation(
    "lesgevers",
    post,
    {
      onSuccess: () => {
        navigate("/lesgevers/lijst");
      },
    }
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
            data-cy="lesgever_naam_input"
          />
          <SelectInput
            label="Groepen"
            name="groep_id"
            data-cy="groep_select"
            placeholder="Kies een groep"
          >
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
            data-cy="geboortedatum_input"
          />
          <TextInput
            label="Type"
            name="type"
            type="text"
            placeholder="Type Lesgever"
            data-cy="type_input"
          />
          <TextInput
            label="Aanwezigheidspercentage"
            name="aanwezigheidspercentage"
            type="number"
            placeholder="Aanwezigheidspercentage"
            data-cy="aanwezigheidspercentage_input"
          />
          <TextInput
            label="Diploma"
            name="diploma"
            type="text"
            placeholder="Diploma"
            data-cy="diploma_input"
          />
          <TextInput
            label="Email"
            name="email"
            type="email"
            placeholder="Email"
            data-cy="email_input"
          />
          <TextInput
            label="GSM"
            name="GSM"
            type="text"
            placeholder="GSM"
            data-cy="gsm_input"
          />
          <TextInput
            label="Wachtwoord"
            name="password"
            type="text"
            placeholder="Wachtwoord"
            data-cy="wachtwoord_input"
          />
          <TextInput
            label="ImageURL"
            name="imageURL"
            type="text"
            placeholder="ImageURL"
            data-cy="imageURL_input"
          />
          <Button mt={2} type="submit" data-cy="submit_lesgever">
            Lesgever toevoegen
          </Button>
        </Form>
      </Formik>
    </Box>
  );
}
