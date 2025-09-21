import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  FlatList,
  Modal 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LAYOUT, wp, hp, normalize } from '../constants/layout';
import colors from '../constants/colors';
import sizes from '../constants/sizes';

// بيانات الفلاتر
const governorates = [
  'القاهرة', 'الإسكندرية', 'الجيزة', 'الشرقية', 'الدقهلية', 
  'البحيرة', 'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'الأقصر', 'أسوان'
];

const categories = [
  'مرضى', 'مستلزمات دراسية', 'كفالات', 'عمليات جراحية', 
  'تبرع بالدم', 'فواتير متأخرة', 'أدوية', 'غارمون', 
  'وصلات مياه', 'أجهزة كهربية', 'أخرى'
];

const caseTypes = [
  'عاجلة', 'قاربت على التمام', 'عامة'
];

const organizations = [
  'جمعية الخير والبركة', 'مؤسسة الرحمة', 'جمعية الإحسان', 
  'مؤسسة الأمل', 'جمعية البر', 'مؤسسة الخير'
];

// عمليات البحث الأخيرة والمقترحة
const recentSearches = [
  'مرضى القاهرة', 'عمليات جراحية عاجلة', 'كفالات أطفال', 'فواتير كهرباء'
];

const suggestedSearches = [
  'حالات عاجلة بالقاهرة', 'عمليات قلب مفتوح', 'مستلزمات دراسية', 
  'تبرع بالدم', 'أجهزة طبية', 'أدوية مزمنة'
];

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGovernorate, setSelectedGovernorate] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCaseType, setSelectedCaseType] = useState('');
  const [selectedOrganization, setSelectedOrganization] = useState('');
  const [showGovernorateModal, setShowGovernorateModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showCaseTypeModal, setShowCaseTypeModal] = useState(false);
  const [showOrganizationModal, setShowOrganizationModal] = useState(false);

  const renderDropdownFilter = (
    title: string, 
    items: string[], 
    selected: string, 
    onSelect: (item: string) => void,
    showModal: boolean,
    setShowModal: (show: boolean) => void
  ) => (
    <View style={styles.filterSection}>
      <Text style={styles.filterTitle}>{title}</Text>
      <TouchableOpacity 
        style={styles.dropdownButton}
        onPress={() => setShowModal(true)}
      >
        <Text style={[
          styles.dropdownText,
          !selected && styles.dropdownPlaceholder
        ]}>
          {selected || `اختر ${title}`}
        </Text>
        <Ionicons name="chevron-down" size={20} color={colors.primary} />
      </TouchableOpacity>

      <Modal
        visible={showModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowModal(false)}
        >
          <TouchableOpacity 
            style={styles.modalContent}
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{title}</Text>
            </View>
            <ScrollView 
              style={styles.modalList}
              showsVerticalScrollIndicator={false}
            >
              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => {
                  onSelect('');
                  setShowModal(false);
                }}
              >
                <Text style={[
                  styles.modalItemText,
                  !selected && styles.modalItemTextSelected
                ]}>
                  الكل
                </Text>
              </TouchableOpacity>
              {items.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.modalItem}
                  onPress={() => {
                    onSelect(item);
                    setShowModal(false);
                  }}
                >
                  <Text style={[
                    styles.modalItemText,
                    selected === item && styles.modalItemTextSelected
                  ]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );

  const renderSearchItem = (item: string, isRecent: boolean = false) => (
    <TouchableOpacity style={styles.searchItem}>
      <Ionicons 
        name={isRecent ? "time-outline" : "search-outline"} 
        size={20} 
        color="teal" 
      />
      <Text style={styles.searchItemText}>{item}</Text>
      <Ionicons name="arrow-forward" size={16} color="#999" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchBarContainer}>
        <Ionicons name="search" size={24} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="ابحث عن الحالات..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={24} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      {/* Filters */}
      <ScrollView style={styles.filtersContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.filtersCard}>
          <Text style={styles.filtersTitle}>فلاتر البحث</Text>
          
          <View style={styles.filtersRow}>
            {renderDropdownFilter('المحافظة', governorates, selectedGovernorate, setSelectedGovernorate, showGovernorateModal, setShowGovernorateModal)}
            {renderDropdownFilter('الفئة', categories, selectedCategory, setSelectedCategory, showCategoryModal, setShowCategoryModal)}
          </View>
          
          <View style={styles.filtersRow}>
            {renderDropdownFilter('نوع الحالة', caseTypes, selectedCaseType, setSelectedCaseType, showCaseTypeModal, setShowCaseTypeModal)}
            {renderDropdownFilter('الجمعية أو المشرف', organizations, selectedOrganization, setSelectedOrganization, showOrganizationModal, setShowOrganizationModal)}
          </View>
        </View>

        {/* Recent Searches */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>عمليات البحث الأخيرة</Text>
          {recentSearches.map((item, index) => (
            <View key={index}>
              {renderSearchItem(item, true)}
              {index < recentSearches.length - 1 && <View style={styles.separator} />}
            </View>
          ))}
        </View>

        {/* Suggested Searches */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>عمليات البحث المقترحة</Text>
          {suggestedSearches.map((item, index) => (
            <View key={index}>
              {renderSearchItem(item)}
              {index < suggestedSearches.length - 1 && <View style={styles.separator} />}
            </View>
          ))}
        </View>

        {/* Search Results Placeholder */}
        {searchQuery.length > 0 && (
          <View style={styles.resultsCard}>
            <Text style={styles.resultsTitle}>نتائج البحث</Text>
            <Text style={styles.resultsText}>
              البحث عن: "{searchQuery}"
            </Text>
            <Text style={styles.resultsSubtext}>
              سيتم عرض النتائج هنا عند تطبيق البحث
            </Text>
          </View>
        )}

        {/* Bottom Padding */}
        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f7',
    paddingTop: 60,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Font',
    color: '#333',
  },
  filtersContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  filtersCard: {
    backgroundColor: colors.secondary,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  filtersTitle: {
    fontSize: 18,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 16,
    textAlign: 'center',
  },
  filterSection: {
    marginBottom: 16,
    flex: 1,
    marginHorizontal: 4,
  },
  filtersRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  filterTitle: {
    fontSize: 14,
    fontFamily: 'Font',
    color: colors.primary,
    marginBottom: 8,
  },
  dropdownButton: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  dropdownText: {
    fontSize: 14,
    fontFamily: 'Font',
    color: colors.primary,
    flex: 1,
  },
  dropdownPlaceholder: {
    color: '#999',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: 16,
    width: '80%',
    maxHeight: '70%',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  modalHeader: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 16,
    fontFamily: 'Font',
    color: colors.primary,
  },
  modalList: {
    maxHeight: 300,
  },
  modalItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalItemText: {
    fontSize: 14,
    fontFamily: 'Font',
    color: '#333',
  },
  modalItemTextSelected: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Font',
    color: 'teal',
    marginBottom: 12,
  },
  searchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  searchItemText: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Font',
    color: '#333',
    marginLeft: 12,
  },
  separator: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginLeft: 32,
  },
  resultsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  resultsTitle: {
    fontSize: 16,
    fontFamily: 'Font',
    color: 'teal',
    marginBottom: 8,
  },
  resultsText: {
    fontSize: 14,
    fontFamily: 'Font',
    color: '#333',
    marginBottom: 4,
  },
  resultsSubtext: {
    fontSize: 12,
    fontFamily: 'Font',
    color: '#666',
  },
  bottomPadding: {
    height: 100,
  },
});
