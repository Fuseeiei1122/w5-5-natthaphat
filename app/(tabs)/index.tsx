import { View, Text,  TouchableOpacity, FlatList} from 'react-native'
import { useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Colors } from '@/constants/theme'
import { rgbaColor } from 'react-native-reanimated/lib/typescript/Colors'

type Snack = {
    snackName: string,
    snackPrice: string
}

export default function Home(){

    const [ allSnack, setAllSnack ] = useState<Snack[]>([])

    useEffect(() => {
        loadSnack()
    }, [])

    async function loadSnack(){
        const data = await AsyncStorage.getItem('snack')
        if (data != null) {
            setAllSnack(JSON.parse(data))
        }
    }

    async function removeSnack(index: number) {
        const newSnack = allSnack.filter((_, i) => i != index)
        await AsyncStorage.setItem('snack', JSON.stringify(newSnack))
    }

    return(
        <View>
            <Text style={{marginLeft:165, alignItems:'center', textAlign:'center', width:100, fontSize:20, color:'dark', backgroundColor:'turquoise', borderRadius:20}}>หน้าแรก</Text>

            <FlatList
                data={allSnack}
                keyExtractor={(_, i) => i.toString()}
                renderItem={({ item, index }) => (
                    <View>
                        <Text style={{color:'green'}}>ชื่อ : {item.snackName.toString()}</Text>
                        <Text style={{color:'blue'}}>ราคา : {item.snackPrice.toString()}</Text>
                        <TouchableOpacity onPress={() => removeSnack(index)}>
                            <Text style={{ color: 'red' }}>ลบ</Text>
                        </TouchableOpacity>
                        <Text>-------------------</Text>
                    </View>
                )}
            />
        </View>
    )
}