function isObjectValid(data, validator) {
  let valid = true

  if(validator.required) return typeof data === typeof validator.type

  Object.keys(validator).forEach((key) => {
    if(validator.required && !data){
      console.log('its required');
      valid = false
      return
    }

    let fieldData
    if(validator[key].required) {
      fieldData = data && data[key]
      valid = fieldData && typeof fieldData === typeof validator[key].type
      return
    }


    valid = data && typeof validator[key] !== typeof fieldData
      ? false
      : valid
  })

  return valid
}

function isValid(body, validator) {
  let isValid = true

  // loop in params, and compare to body
  Object.keys(validator).forEach((key) => {
    // get field definition
    const field = validator[key]
    // get field type
    const type = Array.isArray(field)
      ? `${typeof field[0]}Arr`
      : typeof field

    // find the data sent from body
    const data = body[key]

    switch (type) {
      case 'stringArr':
        data.forEach(x => {
          isValid = typeof x === 'string'
            ? isValid
            : false
        })
        break;

      case 'numberArr':
        data.forEach(x => {
          isValid = typeof x === 'number'
            ? isValid
            : false
        })
        break;

      case 'object':
        // loop in expected parameters from docs
        isValid = isObjectValid(data, field)
          ? isValid
          : false
        break;

      case 'objectArr':
        // loop in expected parameters from docs
        data.forEach(x => {
          isValid = isObjectValid(x, field[0])
            ? isValid
            : false
        })
        break;

      default:
        if(!data) return
        isValid = typeof data === type
          ? isValid
          : false
    }
  })

  if(!isValid) console.log('wrong fields', body, validator)

  return isValid
}

export default isValid
