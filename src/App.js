import { Container, Content, Row } from './styles.js'
import Input from './components/input/index.js'
import Button from './components/button/index.js'

import { useState } from 'react';

function App() {
  const [currentNumber, setCurrentNumber] = useState('0');
  const [firstNumber, setFirstNumber] = useState('0');
  const [operation, setOperation] = useState('');

  const handleOnClear = () => {
    setCurrentNumber('0')
    setFirstNumber('0')
    setOperation('')
  }

  const parseNumber = (value) => {
    return Number(value.replace(',', '.'));
  }

  const formatNumber = (num) => {
    return Number(num.toFixed(2)).toString().replace('.', ',');
  }

  const handleAddComma = () => {
  setCurrentNumber(prev => {
    if (prev.includes(',')) return prev
    return prev + ','
  })
  }

  const handleAddNumber = (num) => {
    setCurrentNumber(prev => `${prev === '0' ? '' : prev}${num}`)
  }

  const handleSumNumbers = () => {
    if(firstNumber === '0') {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0')
      setOperation('+')
    } else {
      const sum = parseNumber(firstNumber) + parseNumber(currentNumber)
      setCurrentNumber(formatNumber(sum))
      setOperation('')
    }
  }

  const handleMinusNumbers = () => {
    if(firstNumber === '0') {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0')
      setOperation('-')
    } else {
      const minus = parseNumber(firstNumber) - parseNumber(currentNumber)
      setCurrentNumber(formatNumber(minus))
      setOperation('')
    }
  }

  const handleMultiNumbers = () => {
    if(firstNumber === '0') {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0')
      setOperation('*')
    } else {
      const multi = parseNumber(firstNumber) * parseNumber(currentNumber)
      setCurrentNumber(formatNumber(multi))
      setOperation('')
    }
  }

  const handleDiviNumbers = () => {
    if(firstNumber === '0') {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0')
      setOperation('/')
    } else {
      const divi = parseNumber(firstNumber) / parseNumber(currentNumber)
      setCurrentNumber(formatNumber(divi))
      setOperation('')
    }
  }

  const handleSquareNumber = () => {
  const number = parseNumber(currentNumber)
  const square = number * number
  setCurrentNumber(formatNumber(square))
  setOperation('')
  }

  const handleEquals = () => {
    if(firstNumber !== '0' && operation !== '' && currentNumber !== '0') {
      switch (operation) {
        case '+':
          handleSumNumbers();
          break;
        case '-':
          handleMinusNumbers();
          break;
        case '*':
          handleMultiNumbers();
          break;
        case '/':
          handleDiviNumbers();
          break;
        case '**':
          handleSquareNumber();
          break;
        default:
          break;
      }
    }
  }
  return (
    <Container>
      <Content>
        <Input value={currentNumber}/>
        <Row>
          <Button label="c" onClick={handleOnClear}/>
          <Button label="/" onClick={handleDiviNumbers}/>
          <Button label="^2" onClick={handleSquareNumber}/>
          <Button label="," onClick={handleAddComma}/>
        </Row>
        <Row>
          <Button label="7" onClick= {() => handleAddNumber('7')}/>
          <Button label="8" onClick= {() => handleAddNumber('8')}/>
          <Button label="9" onClick= {() => handleAddNumber('9')}/>
          <Button label="x" onClick= {handleMultiNumbers}/>
        </Row>
        <Row>
          <Button label="4" onClick= {() => handleAddNumber('4')}/>
          <Button label="5" onClick= {() => handleAddNumber('5')}/>
          <Button label="6" onClick= {() => handleAddNumber('6')}/>
          <Button label="-" onClick= {handleMinusNumbers}/>
        </Row>
        <Row>
          <Button label="1" onClick= {() => handleAddNumber('1')}/>
          <Button label="2" onClick= {() => handleAddNumber('2')} />
          <Button label="3" onClick= {() => handleAddNumber('3')}/>
          <Button label="+" onClick= {handleSumNumbers}/>
        </Row>
        <Row>
          <Button label="0" onClick= {() => handleAddNumber('0')}/>
          <Button label="=" onClick= {handleEquals}/>
        </Row>
      </Content>
    </Container>
  );
}

export default App;
