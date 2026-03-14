import React,{ useEffect, useState } from "react";


export default function Form(props) {
    let data={}
    let errors={}
    const validates={}
    const requireds={}
    const errorTexts={}
    const valueHandlers={}


    // 通过这个函数，拿input select 之类的值
    const monitorHandler=(name,value)=>{
        data=({...data, [name]:value})
        valueHandlers[name](value)
    }


    const register=(name,options)=>{
        const {type,setValue,defaultValue,validate,required,errorText}=options;

        // 检验key是否已经注册
        if(Object.keys(data).includes(name)){
            console.warn(`"${name}" is already registered`)
        }else{
            data[name]=defaultValue
        }

        //设置默认值defaultValue
        setValue(defaultValue)
        valueHandlers[name]=setValue
        validates[name]=validate
        requireds[name]=required
        errorTexts[name]=errorText

        return monitorHandler.bind(this)
    }


    const handleSubmit=()=>{
        errors={}
        // 做必填检验
        for(let key in requireds){
            if(requireds[key]){
                if(!data[key]){
                    // {name:‘必填项不能为空’}
                    errors={...errors, [key]:errorTexts[key]}
                }
            }
        }
        // 做自定义检验
        for(let key in validates){
            if(validates[key]){
                const error=validates[key].test(data[key])
                if(!error){
                    errors={...errors, [key]:errorTexts[key]}
                }
            }
        }
    
        props.onSubmit({data,errors})
       
    }

   
    return (
        <div className="form">
            { props.children.map((child, index) => {
                const childProps={
                    key: index,
                    form:{
                        register,
                        submit: handleSubmit,
                    }
                }
                if(child.props.type === 'submit'){
                    childProps.onClick=handleSubmit
                }
                return React.cloneElement(child, childProps)
            })}
        </div>
    )
    
}