import { useState } from "react";

function Form() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {
    let err = {};

    if (!form.name) err.name = "Full Name is required";

    if (!form.email) err.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      err.email = "Invalid email format";

    if (!form.phone) err.phone = "Phone number is required";

    if (!form.password) err.password = "Password is required";
    else if (form.password.length < 6)
      err.password = "Minimum 6 characters required";

    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSuccess("Form submitted successfully!");
      setForm({
        name: "",
        email: "",
        phone: "",
        password: ""
      });
    } else {
      setSuccess("");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div>
        <label>Full Name</label>
        <input
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />
        <p className="error">{errors.name}</p>
      </div>

      <div>
        <label>Email</label>
        <input
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />
        <p className="error">{errors.email}</p>
      </div>

      <div>
        <label>Phone</label>
        <input
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />
        <p className="error">{errors.phone}</p>
      </div>

      <div>
        <label>Password</label>
        <input
          type="password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />
        <p className="error">{errors.password}</p>
      </div>

      <button type="submit">Submit</button>

      <h3 className="success">{success}</h3>
    </form>
  );
}

export default Form;