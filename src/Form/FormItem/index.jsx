



import React, { useState, useRef, useEffect } from 'react';
export default function FormItem(WrappedComponent) {
    // props 是当这个被包装之后的组件被真正使用在jsx里时，传入的props
    return function FormItemWrapper(props) {
        // 这里可以做一些额外的处理，比如添加额外的props，或者修改props的默认值
        const [value, setValue] = useState(props.defaultValue || '')
        const onChange = useRef()

        useEffect(() => {
            if (!props.form.register) { return }
            if (props.name) {
                // 注册name的key
                // 是From组件通过props传递给FormItem的 form实例。
                if (props.validate && !(props.validate instanceof RegExp)) {
                    throw new Error('FormItem的validate属性必须是RegExp类型')
                }

                onChange.current = props.form.register(props.name, {
                    type: props.type,
                    defaultValue: props.defaultValue || '',
                    required: props.required || false,
                    validate: props.validate,
                    errorText: props.errorText || `${props.name}有误`,
                    setValue,
                })
            } else {
                throw new Error('FormItem必须有name属性')
            }

        }, [])
        // name
        const handleChange = (e) => {
            onChange.current(props.name, e.target.value)
            props.onChange && props.onChange(e)
        }

        return <div><WrappedComponent {...props} value={value} onChange={handleChange} /></div>

    }

}