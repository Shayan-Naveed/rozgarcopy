import React, {useEffect, useRef, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ActionSheet, {SheetManager} from 'react-native-actions-sheet';
// import CustomButton from '~/components/atoms/Button';
// import { theme } from '~/themes/theme';
// import { sizeFont, sizeHeight, sizePadding, sizeWidth } from '~/utils/sizeUtils';

interface CustomActionSheetProps {
  actionSheetRef?: any;
  // onAddLabelClick: (obj: any) => void;
  // items: {
  //     id: number;
  //     label: string;
  // }

  // [];
}

// const minItemWidth = sizeWidth(100); // Minimum item width
// const minItemHeight = sizeWidth(50); // Minimum item height

const CustomActionSheet: React.FC<CustomActionSheetProps> = ({
  actionSheetRef,
}) => {
  const gridContainerRef = useRef(null);
  const [numColumns, setNumColumns] = useState(1);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const toggleItemSelection = (item: any) => {
    if (selectedItems.includes(item)) {
      // Item is already selected, so remove it from the selected items
      setSelectedItems(selectedItems.filter(id => id !== item));
    } else {
      // Item is not selected, so add it to the selected items
      setSelectedItems([...selectedItems, item]);
    }
  };

  const onClickAddLabel = () => {
    SheetManager.hide('photoCategory');
    setSelectedItems([]);
  };

  return (
    <ActionSheet
      ref={actionSheetRef}
      id="photoCategory"
      containerStyle={styles.container}>
      <Text>Hello bottom</Text>
      {/* <View style={styles.header}>
                <Text style={styles.title}>Labels/ Titles</Text>
            </View>
            <ScrollView>
                <View
                    ref={gridContainerRef}
                    style={styles.gridContainer}
                    onLayout={(event) => {
                        // Update the number of columns when the layout changes
                        if (gridContainerRef.current) {
                            const containerWidth = gridContainerRef.current.offsetWidth;
                            const calculatedColumns = Math.floor(containerWidth / minItemWidth);
                            setNumColumns(Math.max(calculatedColumns, 1));
                        }
                    }}
                >
                    {items?.map((item: any) => (
                        <TouchableOpacity
                            key={item.id}
                            onPress={() => toggleItemSelection(item)}
                            style={[
                                styles.gridItem,
                                selectedItems.includes(item) && styles.selectedItem, // Add a style for selected items
                            ]}
                        >
                            <Text style={[styles.textStyle, selectedItems.includes(item) && styles.selectedItem,]}>{item?.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
            <CustomButton
                buttonStyle={styles.uploadButtonStyle}
                textStyle={{ paddingVertical: sizePadding(6) }}
                buttonText={'Add Label'}
                onPress={onClickAddLabel}
            /> */}
    </ActionSheet>
  );
};

const styles = StyleSheet.create({
  container: {
    // height: sizeHeight(450), // Adjust the height as needed
    // backgroundColor: theme.color.bgColor,
  },
  uploadButtonStyle: {
    width: '85%',
    position: 'absolute',
    // bottom: sizePadding(35),
    alignSelf: 'center',
  },
  textStyle: {
    // fontSize: sizeFont(14),
    // fontFamily: theme.font.regular,
  },
  header: {
    flexDirection: 'row',
    // padding: sizePadding(16),
    // paddingBottom: sizePadding(10),
    borderBottomWidth: 1,
    // borderBottomColor: theme.color.borderColor,
  },
  title: {
    // fontSize: sizeFont(20),
    // fontFamily: theme.font.medium,
    // color: theme.color.black,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // paddingTop: sizePadding(10),
    // paddingHorizontal: sizePadding(16),
  },
  gridItem: {
    // width: sizeWidth(100 / minItemWidth - 8), // Adjust the item width as needed
    // height: sizeWidth(100 / minItemHeight - 8), // Adjust the item height as needed
    // marginHorizontal: sizePadding(2),
    // alignItems: 'center',
    // paddingHorizontal: sizePadding(8),
    // paddingVertical: sizePadding(4),
    // borderRadius: sizePadding(6),
    // marginVertical: sizePadding(8),
    borderWidth: 1,
    // borderColor: theme.color.borderColor,
  },
  selectedItem: {
    // backgroundColor: theme.color.primary, // Add a background color for selected items
    // color: theme.color.white
  },
});

export default CustomActionSheet;
