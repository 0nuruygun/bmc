import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity, ScrollView, StatusBar, Platform } from 'react-native';


export default function App() {

  let [age, setAge] = useState(0)
  let [time, setTime] = useState(0)
  let [mdl, setMdl] = useState(0)
  let [cls, setCls] = useState(0)
  let [cost, setCost] = useState(0)
  let [date, setDates] = useState('00/00/0000')
  let [mdlInput, setmdlInput] = useState('Model')
  let [clsInput, setclsInput] = useState('Class')
  const [isVisibleModel, setIsVisibleModel] = useState(false);
  const [isVisibleClass, setIsVisibleClass] = useState(false);


  let today = (days) => {
    // Şu anki tarih
    let tarih = new Date(); // Yeni bir Date nesnesi oluştur

    // Tarihe x gün ekle
    tarih.setDate(tarih.getDate() + parseInt(days)); // days değerini sayıya çevir

    // Gün, ay ve yıl bilgilerini al
    let gun = tarih.getDate();
    let ay = tarih.getMonth() + 1; // Aylar 0'dan başlar, bu yüzden +1 ekliyoruz
    let yil = tarih.getFullYear();

    // Tek haneli gün ve ay değerlerini iki haneli yapmak için
    let formatliGun = gun < 10 ? `0${gun}` : gun;
    let formatliAy = ay < 10 ? `0${ay}` : ay;

    // Tarihi "gün/ay/yıl" formatında döndür
    return `${formatliGun}/${formatliAy}/${yil}`;
  };

  const toggleViewModel = (param) => {
    if (typeof param === "number") {
      setMdl(param);
      // Model seçildiğinde sınıf listesini sıfırla
      setCls(0);
      setclsInput('Class'); // Sınıf seçimini sıfırla
    }
    setIsVisibleModel(!isVisibleModel);
  };

  const toggleViewClass = (param) => {
    if (typeof (param) == "number") {
      setCls(param)
    }
    setIsVisibleClass(!isVisibleClass);
  };

  const calculate = () => {
    if (age && time && cls) {
      let modelConst = (param) => {
        switch (param) {
          // MODEL_A321
          case 1:
            return 18264.48;
          // MODEL_A330
          case 2:
            return 2212.02;
          // MODEL_A350
          case 3:
            return 1208.46;
          default:
            return 0;
        }
      };

      let classConst = (param) => {
        switch (param) {

          // Airbus A321 (IAE PW1100G)
          case 1:
            return 10699.42;
          // Airbus A321 (IAE V2500)
          case 2:
            return 13823.06;
          // Airbus A330-200 (GE CF6)
          case 3:
            return 27316.45;
          // Airbus A330-200 (PW 4000)
          case 4:
            return 21439.01;
          // Airbus A330-200F (PW 4000)
          case 5:
            return 13348.82;
          // Airbus A330-200F (RR RB 211 Trent 700)
          case 6:
            return 6825.91;
          // Airbus A330-300 (GE CF6)
          case 7:
            return 846.67;
          // Airbus A330-300 (RR RB 211 Trent 700)
          case 8:
            return 46586.36;
          // Airbus A350 (RR RB Trent XWB-84)
          case 9:
            return 34485.02;
          // Airbus A320 (IAE V2500)
          case 10:
            return 18605.79;
          default:
            return 0;
        }
      };

      // Maliyet hesapla
      let calculatedCost = (959179.88 + (96096.23 * age) + (11280.16 * time) - modelConst(mdl) - classConst(cls)).toFixed(2);
      setCost(calculatedCost);

      // Tarihi güncelle
      setDates(today(time));
    } else {
      alert("Lütfen tüm alanları doldurun.");
    }
  };

  renderItemModel = () => {
    return (
      <View style={styles.scrollView}>
        <ScrollView>
          <TouchableOpacity onPress={() => { toggleViewModel(10); setmdlInput('A320') }} style={[styles.select]}>
            <Text style={styles.inputText}>A320</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { toggleViewModel(1); setmdlInput('A321') }} style={[styles.select]}>
            <Text style={styles.inputText}>A321</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { toggleViewModel(2); setmdlInput('A330') }} style={[styles.select]}>
            <Text style={styles.inputText}>A330</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { toggleViewModel(3); setmdlInput('A350') }} style={[styles.select]}>
            <Text style={styles.inputText}>A350</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    )
  }

  renderItemClass = () => {
    // Model seçimine göre sınıfları filtrele
    let filteredClasses = [];
    switch (mdl) {
      case 1: // A321
        filteredClasses = [
          { id: 1, name: 'Airbus A321 (IAE PW1100G)' },
          { id: 2, name: 'Airbus A321 (IAE V2500)' },
        ];
        break;
      case 2: // A330
        filteredClasses = [
          { id: 3, name: 'Airbus A330-200 (GE CF6)' },
          { id: 4, name: 'Airbus A330-200 (PW 4000)' },
          { id: 5, name: 'Airbus A330-200F (PW 4000)' },
          { id: 6, name: 'Airbus A330-200F (RR RB 211 Trent 700)' },
          { id: 7, name: 'Airbus A330-300 (GE CF6)' },
          { id: 8, name: 'Airbus A330-300 (RR RB 211 Trent 700)' },
        ];
        break;
      case 3: // A350
        filteredClasses = [
          { id: 9, name: 'Airbus A350 (RR RB Trent XWB-84)' },
        ];
        break;
      case 10: // A320
        filteredClasses = [
          { id: 10, name: 'Airbus A320 (IAE V2500)' },
        ];
        break;
      default:
        filteredClasses = []
        alert('Lütfen Model Seçin');
    }

    return (
      <View style={[styles.scrollView, { height: filteredClasses.length * 50 }]}>
        <ScrollView>
          {filteredClasses.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => {
                toggleViewClass(item.id);
                setclsInput(item.name);
              }}
              style={[styles.select]}
            >
              <Text style={styles.inputText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  renderItemResult = () => {
    return (
      <View style={styles.footer}>
        <Text style={[{ fontSize: 25, padding: 15 }]}>Tahmini Maliyet</Text>
        <Text>Tamamlanma Tarihi {date}</Text>

        <View style={[styles.result]}>
          <Text style={[styles.text, styles.resultBox]}>{cost} ₺</Text>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      {Platform.OS === 'ios' ? (
        <View style={{ paddingTop: 55, color: '#fff' }} barStyle="light-content" />
      ) : <StatusBar style={{backgroundColor:'black'}} />}
      <StatusBar />
      {/*<View style={styles.head}>
        <View >
          <Text style={{ fontSize: 25 }} >Onur UYGUN</Text>
          <Text style={{ color: 'grey' }}>Industrial Engineer</Text>
        </View>
        <Image style={styles.user} source={require('./img/user.png')} />
      </View>*/}

      <View style={styles.head}>
        
        
        <View >
        <Image style={styles.user} source={require('./img/airbus.png')} />
          <Text style={styles.title}>Bakım Maliyet Cetveli</Text>
        </View>
      </View>
      <View>
        <Image style={[styles.planePic]} source={require('./img/777.jpg')} />
      </View>

      <View style={{ height: 55, zIndex: 1 }}>
        <TouchableOpacity style={[styles.inputBox]} onPress={toggleViewModel}>
          <Image style={styles.imgSize} source={require('./img/offline.png')} />
          <Text style={styles.selectText}>{mdlInput}</Text>
          <Image style={styles.imgSize} source={require('./img/down.png')} />
        </TouchableOpacity>
        {isVisibleModel && renderItemModel()}
      </View>

      <View style={{ height: 55, zIndex: 0 }}>
        <TouchableOpacity style={[styles.inputBox]} onPress={toggleViewClass}>
          <Image style={styles.imgSize} source={require('./img/types.png')} />
          <Text style={styles.selectText}>{clsInput}</Text>
          <Image style={styles.imgSize} source={require('./img/down.png')} />
        </TouchableOpacity>
        {isVisibleClass && renderItemClass()}
      </View>

      <View style={[styles.inputBox]}>
        <Image style={styles.imgSize} source={require('./img/time.png')} />
        <TextInput
          clearTextOnFocus
          style={styles.inputText}
          keyboardType="numeric"
          placeholder="Age of Plane"
          placeholderTextColor="#000"
          onChangeText={text => { setAge(text) }}
        ></TextInput>
        <Image style={styles.imgSize} source={require('./img/text.png')} />
      </View>

      <View style={[styles.inputBox]}>
        <Image style={styles.imgSize} source={require('./img/calendar.png')} />
        <TextInput clearTextOnFocus
          style={[styles.inputText]}
          keyboardType="numeric"
          placeholder="Time (Day)"
          placeholderTextColor="#000"
          onChangeText={text => { setTime(text) }}
        ></TextInput>
        <Image style={styles.imgSize} source={require('./img/text.png')} />
      </View>


      <TouchableOpacity
        style={[styles.button, { zIndex: -1 }]}
        onPress={() => {
          calculate();
        }}
      >
        <Text style={[styles.text, { marginRight: 5 }]}>Calculate
        </Text>
        <Image style={{ width: 15, height: 15, marginTop: 2 }} source={require('./img/send.png')} />

      </TouchableOpacity>

      {renderItemResult()}
      <View style={styles.sub}>
        <TouchableOpacity
          onPress={() => {
            events(params);
          }}
        >
          <Image source={require('./img/home.png')} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            events(params);
          }}
        >
          <Image source={require('./img/clock.png')} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            events(params);
          }}
        >
          <Image source={require('./img/heart.png')} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fff',
    zIndex: -1
  },

  text: {
    color: '#fff',
  },

  planePic: {
    width: 320,
    height: 200,
  },

  button: {
    width: '50%',
    marginTop: 9,
    borderRadius: 15,
    height: 35,
    justifyContent: 'center',
    backgroundColor: '#000',
    flexDirection: 'row',
    paddingTop: 8
  },
  result: {
    width: '80%',
    marginTop: 9,
    borderRadius: 15,
    justifyContent: 'center',
    backgroundColor: '#4E92AC',
    flexDirection: 'row'
  },
  inputBox: {
    zIndex: -1,
    width: '80%',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 10,
    height: 40
  },
  inputText: {
    textAlign: 'left',
    width: '70%'
  },
  selectText: {
    textAlign: 'left',
    width: '70%',
    margin: 8
  },
  user: {
    marginTop:15,
    width: 165,
    height: 35,
  },
  head: {
    paddingTop: 15,
    paddingLeft: '10%',
    paddingRight: '10%',
    paddingBottom: 20,
    textAlign: 'left',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  sub: {
    display: 'none',
    position: 'relative',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%'
  },
  resultBox: {
    fontSize: 25,
    margin: 5,
    fontWeight: 'bold'
  },
  pic: {
    width: 25,
    height: 25
  },
  imgSize: {
    width: 25,
    height: 25,
    margin: 5
  },
  select: {
    width: '100%',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 7,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 3,
  },
  scrollView: {
    backgroundColor: '#fff',
    height: 160
  },
  footer: {
    width: '100%',
    alignItems: 'center',
    zIndex: -1
  },
  title:{
    fontSize:15,
    color:'#1e3274'
  }

})