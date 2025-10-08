import '../assets/styles/login.scss'

const Login = ({onClose }) => {

  return (
    <>
    <div className='overlay'></div>
    <div className="login-wrap">
      <h2>Вхід в систему</h2>
     
      <div class="form-wrap">
            <form method="post" id="customer-info" name="customer_info">
                <div class="field">
                    <input type="email" name="email" id="email" placeholder="" required/>
                    <label for="email">Email</label>
                </div>
                <div class="field">
                    <input type="text" name="edrpou" id="edrpou" placeholder="" required/>
                    <label for="name">Пароль</label>
                </div>              
                <button type="submit" class="btn "><span>Вхід</span></button>
            </form>
        </div>
        <button className='btn-close' onClick={onClose}></button>     
    </div>
    </>
  );
};

export default Login;
