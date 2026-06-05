import { useState } from "react";

export default function MultistepForm() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: "",
    country: "",
  });

  const [errors, setErrors] = useState<any>({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateStep = () => {
    const newErrors: any = {};

    if (step === 1) {
      if (!formData.name.trim()) {
        newErrors.name = "Name is required";
      }

      if (!formData.email.includes("@")) {
        newErrors.email = "Invalid Email";
      }
    }

    if (step === 2) {
      if (!formData.city.trim()) newErrors.city = "City is required";

      if (!formData.country.trim()) newErrors.country = "Country is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = () => {
    console.log(JSON.stringify(formData));
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h1>{step}</h1>
      {step === 1 && (
        <>
          <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange}/>
          <p style={{color:"red"}}>{errors.name}</p>
          <input type="text" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
          <p style={{color:"red"}}>{errors.email}</p>
        </>
      )}

      {step === 2 && (
        <>
          <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} />
          <p style={{color:"red"}}>{errors.city}</p>
          <input type="text" name="country" placeholder="Country" value={formData.country} onChange={handleChange} />
          <p style={{color:"red"}}>{errors.country}</p>
        </>
      )}

      {step === 3 && (
        <>
          <p>Name : {formData.name}</p>
          <p>Email : {formData.email}</p>
          <p>City: {formData.city}</p>
          <p>Country : {formData.country}</p>
        </>
      )}

      <div>
        { step > 1 && <button onClick={handleBack}>Back</button>}
        {step < 3 &&<button onClick={handleNext}>Next</button>}
        {step === 3 &&<button onClick={handleSubmit}>Submit</button>}
      </div>
    </div>
  );
}
