import { isAxiosError } from "axios";

export default function Error({ error }) {
  if (isAxiosError(error)) {
    return (
      <div className="alert alert-danger">
        <h4 className="alert-heading">Er is iets foutgelopen</h4>
        <p>
          {error.response.data?.message || error.message}
          {error.response.data?.details && (
            <>
              :
              <br />
              {JSON.stringify(error.response.data.details)}
            </>
          )}
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger">
        <h4 className="alert-heading">Er is een onverwachte error</h4>
        {error.message || JSON.stringify(error)}
      </div>
    );
  }

  return null;
}
