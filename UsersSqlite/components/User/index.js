import {
    Text, TouchableOpacity, View, Image
} from 'react-native';

import styles from './style';
import iconEdit from '../../assets/edit.png';
import iconDelete from '../../assets/delete.png';

export default function UserComponent({ user, onDelete, onEdit }) {
    return (
        <View style={styles.userCard}>
            <View style={styles.userTexts}>
                <Text style={styles.userName}> {user.name}</Text>
                <Text style={styles.userEmail}>{user.email}</Text>
            </View>
            <View style={styles.actionButtons}>
                <TouchableOpacity onPress={() => onDelete(user.code)}>
                    <Image source={iconDelete} style={styles.icon} />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => onEdit(user.code)}>
                    <Image source={iconEdit} style={styles.icon} />
                </TouchableOpacity>
            </View>
        </View>
    );
}
