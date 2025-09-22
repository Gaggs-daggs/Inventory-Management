import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Autocomplete,
  TextField,
  Collapse,
  Alert
} from '@mui/material';
import {
  FileDownload,
  FilterList,
  Assessment,
  Person,
  Inventory2,
  Receipt,
  CalendarToday
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import * as XLSX from 'xlsx';
import EasyAnalyticsDashboard from './EasyAnalyticsDashboard';

const InstrumentCluster = () => {
  // State management
  const [currentModule, setCurrentModule] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [filterOptions, setFilterOptions] = useState({
    categories: [],
    departments: [],
    products: [],
    staff: [],
    order_statuses: [],
    invoice_statuses: [],
    students: [],
    years: []
  });

  // Filter states
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedDepartments, setSelectedDepartments] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [selectedStaff, setSelectedStaff] = useState([]);
  const [selectedOrderStatuses, setSelectedOrderStatuses] = useState([]);
  const [selectedInvoiceStatuses, setSelectedInvoiceStatuses] = useState([]);
  const [selectedInvoiceTypes, setSelectedInvoiceTypes] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [selectedYears, setSelectedYears] = useState([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Alert states
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('info');

  // Module definitions
  const modules = [
    {
      id: 'analytics',
      title: 'Product Analytics',
      description: 'Product inventory and analytics data',
      icon: Assessment,
      color: '#3b82f6',
      filters: ['categories', 'departments', 'years']
    },
    {
      id: 'staff',
      title: 'Staff Management',
      description: 'Staff and user management data',
      icon: Person,
      color: '#f59e0b',
      filters: ['staff', 'departments']
    },
    {
      id: 'invoices',
      title: 'Invoice Management',
      description: 'Invoice and billing data',
      icon: Receipt,
      color: '#8b5cf6',
      filters: ['invoice_statuses', 'invoice_types', 'students', 'staff', 'date_range']
    },
    {
      id: 'lending',
      title: 'Lending Management',
      description: 'Equipment lending and orders data',
      icon: CalendarToday,
      color: '#ec4899',
      filters: ['order_statuses', 'students', 'products', 'categories', 'date_range']
    },
    {
      id: 'students',
      title: 'Student Management',
      description: 'Student records and activity data',
      icon: Person,
      color: '#06b6d4',
      filters: ['students', 'departments', 'years']
    }
  ];

  // Load filter options
  useEffect(() => {
    const loadFilterOptions = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/analytics/filter-options');
        if (response.ok) {
          const data = await response.json();
          setFilterOptions(data);
        }
      } catch (error) {
        console.error('Failed to load filter options:', error);
      }
    };
    loadFilterOptions();
  }, []);

  // Reset filters
  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedDepartments([]);
    setSelectedProducts([]);
    setSelectedStaff([]);
    setSelectedOrderStatuses([]);
    setSelectedInvoiceStatuses([]);
    setSelectedInvoiceTypes([]);
    setSelectedStudents([]);
    setSelectedYears([]);
    setStartDate('');
    setEndDate('');
  };

  // Show alert
  const showAlertMessage = (message, severity = 'info') => {
    setAlertMessage(message);
    setAlertSeverity(severity);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  // Export data
  const exportData = async () => {
    if (!currentModule) return;

    try {
      // Build filter parameters
      const filters = {};
      if (selectedCategories.length > 0) filters.categories = selectedCategories;
      if (selectedDepartments.length > 0) filters.departments = selectedDepartments;
      if (selectedProducts.length > 0) filters.products = selectedProducts;
      if (selectedStaff.length > 0) filters.staff = selectedStaff;
      if (selectedOrderStatuses.length > 0) filters.order_statuses = selectedOrderStatuses;
      if (selectedInvoiceStatuses.length > 0) filters.invoice_statuses = selectedInvoiceStatuses;
      if (selectedInvoiceTypes.length > 0) filters.invoice_types = selectedInvoiceTypes;
      if (selectedStudents.length > 0) filters.students = selectedStudents;
      if (selectedYears.length > 0) filters.years = selectedYears;
      if (startDate) filters.start_date = startDate;
      if (endDate) filters.end_date = endDate;

      const queryParams = new URLSearchParams();
      Object.entries(filters).forEach(([key, values]) => {
        if (key === 'start_date' && values) {
          queryParams.append('from_date', values);
        } else if (key === 'end_date' && values) {
          queryParams.append('to_date', values);
        } else if (key === 'invoice_statuses' && Array.isArray(values) && values.length > 0) {
          queryParams.append('statuses', values.join(','));
        } else if (Array.isArray(values) && values.length > 0) {
          queryParams.append(key, values.join(','));
        } else if (values && typeof values === 'string') {
          queryParams.append(key, values);
        }
      });

      // API endpoints mapping
      const endpoints = {
        analytics: 'products-analytics',
        staff: 'staff-lending',
        invoices: 'invoices-analytics',
        lending: 'orders-analytics',
        students: 'students-analytics'
      };

      const endpoint = endpoints[currentModule];
      const url = `http://localhost:8000/api/analytics/${endpoint}?${queryParams.toString()}`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch data: ${response.status}`);
      }

      const data = await response.json();
      
      // Extract array data from response (some endpoints wrap data in objects)
      let exportData = data;
      if (typeof data === 'object' && !Array.isArray(data)) {
        // Look for array data in the response object
        const arrayKeys = Object.keys(data).filter(key => Array.isArray(data[key]));
        if (arrayKeys.length > 0) {
          exportData = data[arrayKeys[0]]; // Use first array found
        } else {
          exportData = [];
        }
      }
      
      if (!exportData || !Array.isArray(exportData) || exportData.length === 0) {
        showAlertMessage('No data available for export with current filters', 'warning');
        return;
      }

      // Create workbook and worksheet
      const wb = XLSX.utils.book_new();
      const ws = XLSX.utils.json_to_sheet(exportData);
      
      // Add worksheet to workbook
      XLSX.utils.book_append_sheet(wb, ws, currentModule);
      
      // Generate filename with timestamp
      const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
      const filename = `${currentModule}_export_${timestamp}.xlsx`;
      
      // Download file
      XLSX.writeFile(wb, filename);
      
      showAlertMessage(`${currentModule} data exported successfully!`, 'success');
      setDialogOpen(false);
      resetFilters();
      
    } catch (error) {
      console.error('Export error:', error);
      showAlertMessage('Export failed. Please try again.', 'error');
    }
  };

  const handleModuleClick = (moduleId) => {
    setCurrentModule(moduleId);
    setDialogOpen(true);
    resetFilters();
  };

  const getFilterComponent = (filterType) => {
    // Handle date range filter specially
    if (filterType === 'date_range') {
      return (
        <>
          <Grid item xs={6} key="start_date">
            <TextField
              type="date"
              label="Start Date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              size="small"
              InputLabelProps={{ shrink: true }}
              sx={{
                width: '100%',
                '& .MuiOutlinedInput-root': {
                  backgroundColor: 'white',
                  '& fieldset': { borderColor: '#e2e8f0' },
                  '&:hover fieldset': { borderColor: '#cbd5e1' },
                  '&.Mui-focused fieldset': { borderColor: '#3b82f6' }
                }
              }}
            />
          </Grid>
          <Grid item xs={6} key="end_date">
            <TextField
              type="date"
              label="End Date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              size="small"
              InputLabelProps={{ shrink: true }}
              sx={{
                width: '100%',
                '& .MuiOutlinedInput-root': {
                  backgroundColor: 'white',
                  '& fieldset': { borderColor: '#e2e8f0' },
                  '&:hover fieldset': { borderColor: '#cbd5e1' },
                  '&.Mui-focused fieldset': { borderColor: '#3b82f6' }
                }
              }}
            />
          </Grid>
        </>
      );
    }

    const filterConfig = {
      categories: { options: filterOptions.categories, value: selectedCategories, setter: setSelectedCategories, label: 'Categories' },
      departments: { options: filterOptions.departments, value: selectedDepartments, setter: setSelectedDepartments, label: 'Departments' },
      products: { options: filterOptions.products, value: selectedProducts, setter: setSelectedProducts, label: 'Products' },
      staff: { options: filterOptions.staff, value: selectedStaff, setter: setSelectedStaff, label: 'Staff' },
      order_statuses: { options: filterOptions.order_statuses, value: selectedOrderStatuses, setter: setSelectedOrderStatuses, label: 'Order Status' },
      invoice_statuses: { options: filterOptions.invoice_statuses, value: selectedInvoiceStatuses, setter: setSelectedInvoiceStatuses, label: 'Invoice Status' },
      invoice_types: { options: filterOptions.invoice_types, value: selectedInvoiceTypes, setter: setSelectedInvoiceTypes, label: 'Invoice Type' },
      students: { options: filterOptions.students, value: selectedStudents, setter: setSelectedStudents, label: 'Students' },
      years: { options: filterOptions.years, value: selectedYears, setter: setSelectedYears, label: 'Years' }
    };

    const config = filterConfig[filterType];
    if (!config) return null;

    return (
      <Grid item xs={6} key={filterType}>
        <Autocomplete
          multiple
          options={config.options || []}
          value={config.value}
          onChange={(event, newValue) => config.setter(newValue)}
          renderInput={(params) => (
            <TextField 
              {...params} 
              label={config.label}
              size="small"
              sx={{
                '& .MuiOutlinedInput-root': {
                  backgroundColor: 'white',
                  '& fieldset': { borderColor: '#e2e8f0' },
                  '&:hover fieldset': { borderColor: '#cbd5e1' },
                  '&.Mui-focused fieldset': { borderColor: '#3b82f6' }
                }
              }}
            />
          )}
        />
      </Grid>
    );
  };

  return (
    <Box sx={{ p: 3, backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      {/* Alert */}
      <Collapse in={showAlert}>
        <Alert 
          severity={alertSeverity} 
          sx={{ mb: 2, borderRadius: 2 }}
          onClose={() => setShowAlert(false)}
        >
          {alertMessage}
        </Alert>
      </Collapse>

      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: '#1e293b', mb: 1 }}>
          Data Export Hub
        </Typography>
        <Typography variant="body1" sx={{ color: '#64748b' }}>
          Export comprehensive data across all modules
        </Typography>
      </Box>

      {/* Module Grid */}
      <Grid container spacing={2}>
        {modules.map((module) => {
          const IconComponent = module.icon;
          return (
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4} key={module.id}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <Card
                  sx={{
                    height: 100,
                    cursor: 'pointer',
                    border: '1px solid #e2e8f0',
                    borderRadius: 2,
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                    '&:hover': {
                      borderColor: module.color,
                      boxShadow: `0 4px 12px ${module.color}20`
                    },
                    transition: 'all 0.2s ease'
                  }}
                  onClick={() => handleModuleClick(module.id)}
                >
                  <CardContent sx={{ p: 1.5, height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                      <IconComponent sx={{ color: module.color, fontSize: 20, mr: 1 }} />
                      <Typography variant="h6" sx={{ fontWeight: 600, color: '#1e293b', fontSize: '0.9rem' }}>
                        {module.title}
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.75rem', flexGrow: 1, lineHeight: 1.2 }}>
                      {module.description}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                      <FileDownload sx={{ fontSize: 14, color: '#94a3b8', mr: 0.5 }} />
                      <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '0.7rem' }}>
                        Export Excel
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          );
        })}
      </Grid>

      {/* Analytics Dashboard */}
      <EasyAnalyticsDashboard />

      {/* Filter Dialog */}
      <Dialog 
        open={dialogOpen} 
        onClose={() => setDialogOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
          }
        }}
      >
        <DialogTitle sx={{ 
          borderBottom: '1px solid #e2e8f0', 
          display: 'flex', 
          alignItems: 'center',
          bgcolor: '#f8fafc'
        }}>
          <FilterList sx={{ mr: 1, color: '#3b82f6' }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Export {currentModule ? modules.find(m => m.id === currentModule)?.title : ''} Data
          </Typography>
        </DialogTitle>
        
        <DialogContent sx={{ p: 3 }}>
          <Typography variant="body2" sx={{ mb: 3, color: '#64748b' }}>
            Configure filters and export options for your data
          </Typography>
          
          <Grid container spacing={2}>
            {currentModule && modules.find(m => m.id === currentModule)?.filters.map(filterType => 
              getFilterComponent(filterType)
            )}
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 3, borderTop: '1px solid #e2e8f0', bgcolor: '#f8fafc' }}>
          <Button 
            onClick={() => setDialogOpen(false)}
            sx={{ color: '#64748b' }}
          >
            Cancel
          </Button>
          <Button 
            onClick={resetFilters}
            sx={{ color: '#64748b' }}
          >
            Reset Filters
          </Button>
          <Button 
            onClick={exportData}
            variant="contained"
            startIcon={<FileDownload />}
            sx={{ 
              bgcolor: '#3b82f6',
              '&:hover': { bgcolor: '#2563eb' }
            }}
          >
            Export Excel
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default InstrumentCluster;