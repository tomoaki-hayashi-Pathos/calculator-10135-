import { Component,signal } from '@angular/core';
import { Injectable } from '@angular/core';
import { BigNumber } from 'bignumber.js';


@Injectable({
    providedIn: 'root'
})
export class  AppFunc {
    answer:BigNumber = new BigNumber(0);
    num:BigNumber = new BigNumber(0);
    ope_num:BigNumber = new BigNumber(0);

    calc_flag:boolean = false;
    eq_flag:boolean = false;
    signal_dis_num = signal('0');
    operator:string = '';
    sub_ope:string = '';

    other_ope(){
        if(this.operator === `+`){
            this.answer = this.answer.plus(this.num);
        }else if(this.operator === `-`){
            this.answer = this.answer.minus(this.num);
        }else if(this.operator === `×`){
            this.answer = this.answer.times(this.num);
        }else if(this.operator === `÷`){
            this.answer = this.answer.div(this.num);
        }
        console.log('内部の状態:', this.answer);
        
        //桁数調整//
        if(Number.isNaN(this.answer.toNumber())){
            this.signal_dis_num.set('Error');
        }else{
            console.log('Errorが出ていない場合'); 
            if(this.answer.toString().length >= 10){
                //シグナルに変換//
                this.signal_dis_num.set(this.answer.toString().slice(0, 10) + "e");
                console.log('内部の状態は:', this.signal_dis_num()); 
            }else{
                //シグナルに変換//
                this.signal_dis_num.set(this.answer.toString());
            }
        }
    }
    /*演算子が入力されているうえで二つ目の数字が入力されているか*/
    add(){
        this.num = new BigNumber(0);
        if(this.operator === ''||(this.operator !== '' && this.calc_flag === true)){/*(1+←ここor1+2=3+←ここ）演算子が入力されていない場合*/
            this.answer = new BigNumber(this.signal_dis_num());
        }else if(this.operator !== '' && this.calc_flag === false){/*演算子一回目の入力（1+2+←ここ）=イコールか数字の入力で計算確定？*/
            this.num = new BigNumber(this.signal_dis_num());
            this.other_ope();
        }
        this.calc_flag = true;
        this.eq_flag = false;
        this.operator = '+';
    }
    minus(){
        this.num = new BigNumber(0);
        if(this.operator === ''||(this.operator !== '' && this.calc_flag === true)){
            this.answer = new BigNumber(this.signal_dis_num());
        }else if(this.operator !== '' && this.calc_flag === false){
            this.num = new BigNumber(this.signal_dis_num());
            this.other_ope();
        }
        this.calc_flag = true;
        this.eq_flag = false;
        this.operator = '-';
    }
    multi(){
        this.num = new BigNumber(0);
        if(this.operator === ''||(this.operator !== '' && this.calc_flag === true)){
            this.answer = new BigNumber(this.signal_dis_num());
        }else if(this.operator !== '' && this.calc_flag === false){
            this.num = new BigNumber(this.signal_dis_num());
            this.other_ope();
        }
        this.calc_flag = true;
        this.eq_flag = false;
        this.operator = '×';
    }
    div(){
        this.num = new BigNumber(0);
        if(this.operator === ''||(this.operator !== '' && this.calc_flag === true)){
            this.answer = new BigNumber(this.signal_dis_num());
        }else if(this.operator !== '' && this.calc_flag === false){
            this.num = new BigNumber(this.signal_dis_num());
            this.other_ope();
        }
        this.calc_flag = true;
        this.eq_flag = false;
        this.operator = '÷';
    }
    equ(){
        if(this.calc_flag === false){
            if(this.eq_flag === false){
                this.eq_flag = true;
                this.num = new BigNumber(this.signal_dis_num());
                this.other_ope();
                this.sub_ope = this.operator;
                this.operator = '';
            }else{
                this.operator = this.sub_ope;
                this.other_ope();
                this.operator = '';
            }
        }
    }
    clear(){
        this.answer = new BigNumber(0);
        this.num = new BigNumber(0);
        this.operator = '';
        //シグナルに変換//
        this.signal_dis_num.set('0');
        this.calc_flag = false;
        this.eq_flag = false;
    }

    ce(){
        this.eq_flag = false;
        if(this.calc_flag === false){
            this.signal_dis_num.set('0');
        }else{
            return;
        }
    }
    //これらワンアクションで値が変わる
    option(a:string){
        this.eq_flag = false;
        if(this.calc_flag === false){
            console.log('内部の状態:演算子が入力されていない場合');
            this.ope_num = new BigNumber(Number(this.signal_dis_num()));
            if(a === '%'){
                this.signal_dis_num.set(this.ope_num.times(0.01).toString());
            }else if(a === '√'){
                this.signal_dis_num.set(this.ope_num.sqrt().toString());
            }else if(a === '±'){
                this.signal_dis_num.set(this.ope_num.times(-1).toString());
            }
            if(Number.isNaN(Number(this.signal_dis_num()))){
                this.signal_dis_num.set('Error');
            }else{
                if(this.signal_dis_num().length >= 10){
                    this.signal_dis_num.set(this.signal_dis_num().slice(0, 10) + "e");
                }
            }
        }
        console.log('内部の状態:', this.signal_dis_num()); 
    }

    dot(){
        if(this.eq_flag === false){
            if(this.signal_dis_num() === '0'){
                this.signal_dis_num.set('0.');
            }else{
                if(this.signal_dis_num().includes('.')===false){
                    this.signal_dis_num.set(this.signal_dis_num() + '.');
                }
            }
        }
    }
    

    //数字入力ボタン//
    num_dis(a:number){
        if(this.signal_dis_num() === '0'){
            //シグナルに変換//
            this.signal_dis_num.set('');
        }
        if(this.calc_flag===true||this.eq_flag===true){
            //シグナルに変換//
            this.signal_dis_num.set('');
            this.calc_flag = false;
            this.eq_flag = false;
        } 
        if(this.signal_dis_num().length < 10){
            //シグナルに変換//
            this.signal_dis_num.set(this.signal_dis_num() + a.toString());
        }
        console.log('内部の状態:', this.signal_dis_num()); 
    }
}


