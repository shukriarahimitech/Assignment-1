export default function Contact() {
  return (
    <section>
      <h1>Contact</h1>
      
      <form>
        <div>
          <label>Name</label>
          <br />
          <input type="text" />
        </div>

        <br />

        <div>
          <label>Email</label>
          <br />
          <input type="email" />
        </div>

        <br />

        <div>
          <label>Message</label>
          <br />
          <textarea rows="6"></textarea>
        </div>

        <br />
        <button type="submit">
          Send Message
        </button>
      </form>
    </section>
  );
}