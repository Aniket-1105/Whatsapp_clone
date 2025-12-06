import React, { Component } from "react";

/**
 * Contact Section
 * - Simple form with Name, Email and Message (textarea)
 */
class Contact extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      email: "",
      message: ""
    };
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Thank you, ${this.state.name || "friend"}! Your message has been recorded.`
    );
    this.setState({ name: "", email: "", message: "" });
  };

  render() {
    const { name, email, message } = this.state;

    return (
      <section id="contact" className="card contact-card">
        <h2>Contact Section</h2>

        <form className="contact-form" onSubmit={this.handleSubmit}>
          <label>
            Name
            <input
              type="text"
              name="name"
              value={name}
              onChange={this.handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={email}
              onChange={this.handleChange}
              required
            />
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows="4"
              value={message}
              onChange={this.handleChange}
              required
            />
          </label>

          <button type="submit" className="primary-btn">
            Send Message
          </button>
        </form>
      </section>
    );
  }
}

export default Contact;
