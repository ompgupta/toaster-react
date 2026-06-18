import React, { useState, createContext, useContext } from 'react'
import './styles.css'
import CloseIcon from './Assets/CloseIcon'
import InfoIcon from './Assets/InfoIcon'
import WarnIcon from './Assets/WarnIcon'
import CircleCheckIcon from './Assets/CircleCheckIcon'
import SpinIcon from './Assets/SpinIcon'
const stausTypeIcon = {
  warning: <WarnIcon />,
  success: <CircleCheckIcon />,
  loading: <SpinIcon />
}
const ToasterContext = createContext({
  success: () => { },
  error: () => { },
  warning: () => { },
  promise: () => { },
  dismiss: () => { }
});
const ToasterProvider = ({ children, position = "top-right", dark = false }) => {
  const [data, setData] = useState([])
  const [promiseData, setPromiseData] = useState([])
  const [argObj, setArgObj] = useState({
    duration: 3000,
    closeButton: true,
  })
  const { duration, closeButton } = argObj;
  const removeData = (id, isPromise = false) => {
    if (isPromise) {
      setPromiseData((prev) => prev.filter((it) => it.id !== id))
    } else {
      setData((prev) => prev.filter((it) => it.id !== id))
    }

  }
  const addToast = (text, obj, statusType = "info") => {
    const id = Date.now();
    setArgObj((prev) => ({ ...prev, ...obj }));
    setData((prev) => [...prev, { id, text, statusType}]);
    const timeout = obj?.duration ?? argObj.duration;
    setTimeout(() => {
      removeData(id);
    }, timeout);
  }
  const updateState = (id, newObjData, giveObj) => {
    setPromiseData(pre => pre.map(item =>
      item.id === id
        ? { ...item, ...newObjData }
        : item
    ));
    setTimeout(() => {
      removeData(id, true)
    }, giveObj.duration || 3000)
  }

  const handlePromise = async (promise, message = {}, obj = {}) => {
    const setId = Date.now();
    const errMsg = message.error || "Something went wrong";
    const succMsg = message.success || "Success"
    const pendMsg = message.pending || "Loading..."
    const newObjData = { id: setId, statusType: "loading", text: pendMsg }
    setPromiseData(pre => [...pre, newObjData]);
    try {
      const result = await (typeof promise === "function" ? promise() : promise)
      updateState(setId, { text: result?.message || succMsg, statusType: "success" }, obj);
      return result;
    } catch (error) {
      updateState(setId, { text: error?.message || errMsg, statusType: "error" }, obj);
      throw error;
    }
  };
  const toaster = Object.assign(
    function (text, obj) {
      return addToast(text, obj);
    },
    {
      success: (text, obj) => addToast(text, obj, "success"),
      error: (text, obj) => addToast(text, obj, "error"),
      warning: (text, obj) => addToast(text, obj, "warning"),
      dismiss: () => setData([]),
      promise: (promise, message, obj) => handlePromise(promise, message, obj)
    }
  );
  return (
    <ToasterContext.Provider value={toaster}>
      {children}
      <div className={`toast-box-main ${position}`}>
        {[...data, ...promiseData].map((item, i) => (
          <div className={`toast-box ${dark ? "dark" : ""}`} key={i}>
            <div className='toast-content'>
              <div className='text'>
                {stausTypeIcon[item.statusType] || <InfoIcon error={item.statusType === "error"} />}
                {item?.text}</div>
              {closeButton && <div onClick={() => removeData(item?.id)} className={`close-btn ${dark ? "dark" : ""}`}><CloseIcon /></div>}
            </div>
          </div>
        ))}

      </div>


    </ToasterContext.Provider>
  )
}
const useToaster = () => {
  const context = useContext(ToasterContext)
  if (!context) return
  return context;
}
export { ToasterProvider, useToaster }
