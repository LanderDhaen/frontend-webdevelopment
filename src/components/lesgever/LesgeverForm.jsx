import { useCallback } from "react";
import Error from "../Error";
import { useForm } from "react-hook-form";
import { save } from "../../api";
import useSWRMutation from "swr/mutation";

export default function LesgeverForm() {
  const { trigger: saveLesgever, error: saveError } = useSWRMutation(
    "lesgevers",
    save
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  // kan hier de currentLesgever values meegeven ipv de useEffect van in voorbeeld

  /* CurrentLesgever ? { values: id: currentLesgever.etc } : {}*/

  const onSubmit = useCallback(
    async (data) => {
      console.log(data);
      const {
        naam,
        groep,
        geboortedatum,
        type,
        aanwezigheidspercentage,
        diploma,
        email,
        GSM,
        groep_id,
      } = data;
      await saveLesgever({
        naam,
        groep,
        geboortedatum,
        type,
        aanwezigheidspercentage: parseInt(aanwezigheidspercentage),
        diploma,
        email,
        GSM: parseInt(GSM),
        groep_id: parseInt(groep_id),
      });
      reset();
    },
    [reset, saveLesgever]
  );

  const SelectInput = ({
    label,
    placeholder,
    validation,
    name,
    opties,
    ...rest
  }) => {
    return (
      <div className="form-group mb-4">
        <label htmlFor={name}>{label}</label>
        <select
          {...register(name, validation)}
          placeholder={placeholder}
          id={name}
          name={name}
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
        {errors[name] && (
          <small className="form-text text-danger">
            {errors[name].message}
          </small>
        )}
      </div>
    );
  };

  const DateInput = ({ label, placeholder, validation, name, ...rest }) => {
    return (
      <div className="form-group mb-4">
        <label htmlFor={name}>{label}</label>
        <input
          {...register(name, validation)}
          type="date"
          placeholder={placeholder}
          id={name}
          name={name}
          className="form-control"
          {...rest}
        />
        {errors[name] && (
          <small className="form-text text-danger">
            {errors[name].message}
          </small>
        )}
      </div>
    );
  };

  const TextInput = ({ label, placeholder, validation, name, ...rest }) => {
    return (
      <div className="form-group mb-4">
        <label htmlFor={name}>{label}</label>
        <input
          {...register(name, validation)}
          type="text"
          placeholder={placeholder}
          id={name}
          name={name}
          className="form-control"
          {...rest}
        />
        {errors[name] && (
          <small className="form-text text-danger">
            {errors[name].message}
          </small>
        )}
      </div>
    );
  };

  return (
    <>
      <h2>Voeg een lesgever toe</h2>
      <Error error={saveError} />
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextInput
          label="Naam: "
          type="text"
          name="naam"
          placeholder="Naam van deze lesgever"
          validation={{ required: " Je dient dit veld in te vullen" }}
          errors={errors}
          data-cy="naam-input"
        />
        <SelectInput
          label="Groep: "
          type="select"
          name="groep"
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
          data-cy="groep-input"
        />
        <DateInput
          label="Geboortedatum: "
          type="date"
          name="geboortedatum"
          placeholder="Geboortedatum van deze lesgever"
          validation={{ required: " Je dient een geboortedatum in te vullen" }}
          errors={errors}
          data-cy="date-input"
        />
        <SelectInput
          label="Type lesgever: "
          type="select"
          name="type"
          placeholder="Kies het type van deze lesgever"
          defaultValue=""
          opties={["Reserve", "Vast", "Verantwoordelijke", "Redder", "Lesvrij"]}
          validation={{ required: " Je dient een type te kiezen" }}
          errors={errors}
          data-cy="type-input"
        />
        <TextInput
          label="Aanwezigheidspercentage: "
          type="text"
          name="aanwezigheidspercentage"
          placeholder="Aanwezigheidspercentage van deze lesgever"
          validation={{ required: " Je dient dit veld in te vullen" }}
          errors={errors}
          data-cy="aanwezigheidspercentage-input"
        />
        <SelectInput
          label="Diploma: "
          type="select"
          name="diploma"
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
          data-cy="diploma-input"
        />
        <TextInput
          label="Email: "
          type="text"
          name="email"
          placeholder="Email-adres van deze lesgever"
          validation={{ required: " Je dient een email-adres in te vullen" }}
          errors={errors}
          data-cy="email-input"
        />
        <TextInput
          label="GSM-nummer: "
          type="text"
          name="GSM"
          placeholder="GSM-nummer van deze lesgever"
          validation={{ required: " Je dient een gsm-nummer in te vullen" }}
          errors={errors}
          data-cy="GSM-input"
        />
        <TextInput
          label="Groep ID: "
          type="text"
          name="groep_id"
          placeholder="Groep ID van deze lesgever"
          validation={{ required: " Je dient dit veld in te vullen" }}
          errors={errors}
          data-cy="groep_id-input"
        />
        <br />
        <button
          type="submit"
          className="btn btn-primary"
          data-cy="submit-button"
        >
          Voeg deze lesgever toe aan de database
        </button>
      </form>
    </>
  );
}
