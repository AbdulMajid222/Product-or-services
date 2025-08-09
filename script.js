
 const form = document.getElementById('form');
    const name = document.getElementById("name");
    const fname = document.getElementById("fname");
    const myclass = document.getElementById("myclass");
    const phonno = document.getElementById("phonno");
    const email = document.getElementById("email");

    form.addEventListener('submit', e => {
      e.preventDefault();
      validateInputs();
    });

    const setError = (element, message) => {
      const inputControl = element.parentElement;
      const errorDisplay = inputControl.querySelector(".error");
      errorDisplay.innerText = message;
      inputControl.classList.add('error');
      inputControl.classList.remove('success');
    };

    const setSuccess = (element) => {
      const inputControl = element.parentElement;
      const errorDisplay = inputControl.querySelector(".error");
      errorDisplay.innerText = '';
      inputControl.classList.add('success');
      inputControl.classList.remove('error');
    };

    const validateInputs = () => {
      const nameValue = name.value.trim();
      const fnameValue = fname.value.trim();
      const myclassValue = myclass.value.trim();
      const phonnoValue = phonno.value.trim();
      const emailValue = email.value.trim();

      if (nameValue === '') {
        setError(name, 'Name is required');
      } else {
        setSuccess(name);
      }

      if (fnameValue === '') {
        setError(fname, 'Father Name is required');
      } else {
        setSuccess(fname);
      }

      if (myclassValue === '') {
        setError(myclass, 'Class is required');
      } else {
        setSuccess(myclass);
      }

      if (phonnoValue === '') {
        setError(phonno, 'Phone number is required');
      } else {
        setSuccess(phonno);
      }

      if (emailValue === '') {
        setError(email, 'Email is required');
      } else {
        setSuccess(email);
      }
    };
