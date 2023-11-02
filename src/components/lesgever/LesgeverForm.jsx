import React, { useCallback } from "react";
import { useForm } from "react-hook-form";
import { add } from "../../api";
import useSWRMutation from "swr/mutation";

export default function LesgeverForm() {
  const { trigger: saveLesgever, error: saveError } = useSWRMutation(
    "lesgevers",
    add
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = useCallback(
    async (data) => {
      const {
        naam,
        groep,
        geboortedatum,
        type,
        aanwezigheidspercentage,
        diploma,
        email,
        GSM,
      } = data;
      await saveLesgever({
        naam,
        groep,
        geboortedatum,
        type,
        aanwezigheidspercentage,
        diploma,
        email,
        GSM,
      });
      reset();
    },
    [reset, saveLesgever]
  );

  const SelectInput = ({ label, placeholder, validation, opties, ...rest }) => {
    return (
      <div className="form-group mb-4">
        <label htmlFor={label}>{label}</label>
        <select
          {...register(label, validation)}
          placeholder={placeholder}
          id={label}
          name={label}
          className="form-control"
          {...rest}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {opties.map((optie) => (
            <option key={optie} value={optie}>
              {optie}
            </option>
          ))}
        </select>
        {errors[label] && (
          <small className="form-text text-danger">
            {errors[label].message}
          </small>
        )}
      </div>
    );
  };

  const DateInput = ({ label, placeholder, validation, ...rest }) => {
    return (
      <div className="form-group mb-4">
        <label htmlFor={label}>{label}</label>
        <input
          {...register(label, validation)}
          type="date"
          placeholder={placeholder}
          id={label}
          name={label}
          className="form-control"
          {...rest}
        />
        {errors[label] && (
          <small className="form-text text-danger">
            {errors[label].message}
          </small>
        )}
      </div>
    );
  };

  const TextInput = ({ label, placeholder, validation, ...rest }) => {
    return (
      <div className="form-group mb-4">
        <label htmlFor={label}>{label}</label>
        <input
          {...register(label, validation)}
          type="text"
          placeholder={placeholder}
          id={label}
          name={label}
          className="form-control"
          {...rest}
        />
        {errors[label] && (
          <small className="form-text text-danger">
            {errors[label].message}
          </small>
        )}
      </div>
    );
  };

  return (
    <>
      <h2>Voeg een lesgever toe</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextInput
          label="Naam: "
          type="text"
          placeholder="Naam van deze lesgever"
          validation={{ required: " Je dient dit veld in te vullen" }}
          errors={errors}
        />
        <SelectInput
          label="Groep: "
          type="select"
          placeholder="Kies de groep van deze lesgever"
          defaultValue=""
          opties={[
            "Eendjes",
            "Pinguïns",
            "Waterschildpadden",
            "Otters",
            "Walrussen",
            "Orkas",
            "Dolfijnen",
            "Los",
          ]}
          validation={{ required: " Je dient een groep te kiezen" }}
          errors={errors}
        />
        <DateInput
          label="Geboortedatum: "
          type="date"
          placeholder="Geboortedatum van deze lesgever"
          validation={{ required: " Je dient een geboortedatum in te vullen" }}
          errors={errors}
        />
        <SelectInput
          label="Type lesgever: "
          type="select"
          placeholder="Kies het type van deze lesgever"
          defaultValue=""
          opties={["Reserve", "Vast", "Verantwoordelijke", "Redder", "Lesvrij"]}
          validation={{ required: " Je dient een type te kiezen" }}
          errors={errors}
        />
        <SelectInput
          label="Diploma: "
          type="select"
          placeholder="Kies het diploma van deze lesgever"
          defaultValue=""
          opties={[
            "Geen",
            "Initiator",
            "Basisredder",
            "Hoger redder",
            "Leerkracht LO",
          ]}
          validation={{ required: "Je dient een diploma te kiezen" }}
          errors={errors}
        />
        <TextInput
          label="Email: "
          type="text"
          placeholder="Email-adres van deze lesgever"
          validation={{ required: " Je dient een email-adres in te vullen" }}
          errors={errors}
        />
        <TextInput
          label="GSM-nummer: "
          type="text"
          placeholder="GSM-nummer van deze lesgever"
          validation={{ required: " Je dient een gsm-nummer in te vullen" }}
          errors={errors}
        />
        <br />
        <button type="submit" className="btn btn-primary">
          Voeg deze lesgever toe aan de database
        </button>
      </form>
    </>
  );
}
