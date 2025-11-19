import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, Calendar, Users, AlertCircle, CheckCircle, ChevronRight, Copy, BarChart, Plus, Filter, RefreshCw, ExternalLink, XCircle, Play, PlayCircle, ChevronDown, ChevronUp, Video, UserCheck, GraduationCap } from 'lucide-react';

const TechOpsDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('today');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [sessionFilter, setSessionFilter] = useState('all');
  const [showDateDropdown, setShowDateDropdown] = useState(false);
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');
  const [selectedClassForStudent, setSelectedClassForStudent] = useState(null);
  const [agoraExpanded, setAgoraExpanded] = useState(null);
  const [selectedSessionInDashboard, setSelectedSessionInDashboard] = useState(null);
  const [studentStatusFilter, setStudentStatusFilter] = useState('all');
  const [expandedCards, setExpandedCards] = useState(new Set());
  const [curriculumFilter, setCurriculumFilter] = useState('all');
  const [sessionIdFilter, setSessionIdFilter] = useState(null);
  const [taggedSessions, setTaggedSessions] = useState(new Set());

  // Tag Issue modal state
  const [issueModalFor, setIssueModalFor] = useState(null);
  const [issueType, setIssueType] = useState('No Issue');
  const [issueText, setIssueText] = useState('NA');
  const [resolutionText, setResolutionText] = useState('NA');

  // NVD state management
  const [editingNVD, setEditingNVD] = useState(null);
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [editingTimeline, setEditingTimeline] = useState(null);
  const [selectedNVDCard, setSelectedNVDCard] = useState(null);
  const [nvdStatusFilter, setNvdStatusFilter] = useState('all');
  const [showDeliveredModal, setShowDeliveredModal] = useState(null);
  const [studentIssueFilter, setStudentIssueFilter] = useState('all');

  // Logged-in user context (simulated)
  const loggedInUser = { id: 'ops-1001', name: 'TechOps User' };

  // Ref for dropdown click-outside handling
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDateDropdown(false);
      }
    };

    if (showDateDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showDateDropdown]);

  // Clear selected NVD card after 3 seconds
  useEffect(() => {
    if (selectedNVDCard) {
      const timer = setTimeout(() => {
        setSelectedNVDCard(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [selectedNVDCard]);

  // Sample data structure - generator to ensure 10+ per date bucket
  const generateSampleData = () => {
    const students = [
      { studentId: '1140', studentName: 'Divya Damania', batch: 'IB-2025-A', subjects: ['Mathematics', 'Physics', 'Chemistry'], primaryTeacher: 'Vivek Kumar Agarwal' },
      { studentId: '1141', studentName: 'Siddhanth Kumar', batch: 'IGCSE-2025-B', subjects: ['Mathematics', 'Chemistry'], primaryTeacher: 'Kushagra Sharma' },
      { studentId: '1142', studentName: 'Prateek Sharma', batch: 'IB-2025-A', subjects: ['Physics', 'Chemistry'], primaryTeacher: 'Renu Sharma' },
      { studentId: '1143', studentName: 'Isa Dugar', batch: 'AP-2025-C', subjects: ['Mathematics'], primaryTeacher: 'Leena Raghuwanshi' },
      { studentId: '1145', studentName: 'Rahul Verma', batch: 'CBSE-2025-D', subjects: ['Mathematics', 'Physics'], primaryTeacher: 'Priya Singh' }
    ];
    const teacherByStudent = {
      '1140': { teacherName: 'Vivek Kumar Agarwal', teacherId: '2234' },
      '1141': { teacherName: 'Kushagra Sharma', teacherId: '2235' },
      '1142': { teacherName: 'Renu Sharma', teacherId: '2236' }, 
      '1143': { teacherName: 'Leena Raghuwanshi', teacherId: '2237' },
      '1145': { teacherName: 'Priya Singh', teacherId: '2238' }
    };
    const classNames = ['Functions', 'Vectors', 'Algebra Basics', 'Calculus Advanced', 'Electrochemistry', 'Mechanics', 'Trigonometry', 'Matrices', 'Kinematics', 'Optics', 'Integration', 'Probability'];
    const curriculums = ['International', 'Indian'];
    const browsers = ['Chrome; Mac', 'Chrome; Windows', 'Firefox; Windows', 'Safari; Mac'];
    const statuses = ['ongoing', 'scheduled', 'completed', 'cancelled'];
    const pick = (arr, i) => arr[i % arr.length];
    const now = new Date();
    const makeTime = (base, startHour) => {
      const s = new Date(base);
      s.setHours(startHour, 0, 0, 0);
      const e = new Date(s);
      e.setHours(s.getHours() + 1);
      return [s, e];
    };

    const items = [];
    let seq = 5600;

    const pushForDayOffset = (offset, count) => {
      for (let i = 0; i < count; i++) {
        const student = students[i % students.length];
        const teacher = teacherByStudent[student.studentId];
        const base = new Date(now);
        base.setDate(now.getDate() + offset);
        const hour = 9 + (i % 8); // 9 to 16
        const [start, end] = makeTime(base, hour);
        // For today's classes, make more of them ongoing
        const status = offset === 0 && i < 30 ? 'ongoing' : pick(statuses, i);
        const sessionId = String(seq++);
        const classId = String(12000 + (i % 80));
        const className = pick(classNames, i);
        const curriculum = pick(curriculums, i);
        const cameraOptions = ['Connected', 'Disconnected', 'Not Connected'];
        const micOptions = ['Connected', 'Muted', 'Not Connected'];
        const permOptions = ['Allowed', 'Denied', 'Not Requested'];
        const recordingOptions = ['Active', 'Completed', 'Not Started', 'Error'];
        const whiteboardOptions = ['On', 'Off'];
        const band = status === 'ongoing' ? `${(Math.random()*3+1.5).toFixed(1)} Mbps` : (i % 3 === 0 ? 'N/A' : `${(Math.random()*4+1).toFixed(1)} Mbps`);
        const issues = [];
        if (i % 4 === 0) issues.push('Recording Issue: Failed to start | Resolution: Retried');
        if (i % 7 === 0) issues.push('Camera Issue: Permission denied | Resolution: Guided user');

        items.push({
          sessionId,
          className,
          classId,
          curriculum,
          studentName: student.studentName,
          studentId: student.studentId,
          teacherName: teacher.teacherName,
          teacherId: teacher.teacherId,
          timing: start.toISOString(),
          endTime: end.toISOString(),
          bandwidth: band,
          cameraStatus: pick(cameraOptions, i),
          cameraPermission: pick(permOptions, i+1),
          micStatus: pick(micOptions, i+2),
          micPermission: pick(permOptions, i+3),
          whiteboard: pick(whiteboardOptions, i+4),
          browserDevice: pick(browsers, i+5),
          // recordingStatus: pick(recordingOptions, i+6),
          pptStatus: i % 5 === 0 ? 'Not Mapped' : 'Mapped',
          status,
          issues,
          recordingLink: `https://recordings.example.com/${sessionId}`,
          agoraLink: `https://agora.example.com/${sessionId}`,
          studentJoiningLink: `https://class.example.com/student/${sessionId}`,
          teacherJoiningLink: `https://class.example.com/teacher/${sessionId}`
        });
      }
    };

    // Today: 30 (with more ongoing), Yesterday: 12, Tomorrow: 8, Last week (3-9 days ago): 12, Last month: 12
    pushForDayOffset(0, 50);
    pushForDayOffset(-1, 12);
    pushForDayOffset(1, 8);
    for (let d = -3; d >= -9; d -= 2) pushForDayOffset(d, 4);
    for (let d = -15; d >= -30; d -= 5) pushForDayOffset(d, 6);

    // Include the original hand-crafted examples as well for continuity
    const originals = [
    {
      sessionId: '5487',
      className: 'Types of Relations for Orientation',
      classId: '12341',
      curriculum: 'International',
      studentName: 'Divya Damania',
      studentId: '1140',
      teacherName: 'Vivek Kumar Agarwal',
      teacherId: '2234',
      timing: '2025-11-04 10:00:00',
      endTime: '2025-11-04 11:00:00',
      bandwidth: '3.5 Mbps',
      cameraStatus: 'Connected',
      cameraPermission: 'Allowed',
      micStatus: 'Connected',
      micPermission: 'Allowed',
      whiteboard: 'On',
      browserDevice: 'Chrome; Mac',
      recordingStatus: 'Active',
      pptStatus: 'Mapped',
      status: 'ongoing',
      issues: ['Connection issue'],
      issueType: 'Connection Issue',
      issueText: 'Student experienced intermittent connection drops',
      resolutionText: 'NA',
      recordingLink: 'https://recordings.example.com/5487',
      agoraLink: 'https://agora.example.com/5487',
      studentJoiningLink: 'https://class.example.com/student/5487',
      teacherJoiningLink: 'https://class.example.com/teacher/5487'
    },
    {
      sessionId: '5488',
      className: 'Functions',
      classId: '12342',
      curriculum: 'International',
      studentName: 'Siddhanth Kumar',
      studentId: '1141',
      teacherName: 'Kushagra Sharma',
      teacherId: '2235',
      timing: '2025-11-04 11:30:00',
      endTime: '2025-11-04 12:30:00',
      bandwidth: '2.8 Mbps',
      cameraStatus: 'Connected',
      cameraPermission: 'Allowed',
      micStatus: 'Muted',
      micPermission: 'Allowed',
      whiteboard: 'On',
      browserDevice: 'Chrome; Mac',
      recordingStatus: 'Error',
      pptStatus: 'Mapped',
      status: 'ongoing',
      issues: ['Recording failed to start'],
      issueType: 'Technical Issue',
      issueText: 'Recording failed to start due to server error',
      resolutionText: 'Restarted recording service',
      recordingLink: 'https://recordings.example.com/5488',
      agoraLink: 'https://agora.example.com/5488',
      studentJoiningLink: 'https://class.example.com/student/5488',
      teacherJoiningLink: 'https://class.example.com/teacher/5488'
    },
    {
      sessionId: '5489',
      className: 'Calculus Advanced',
      classId: '12348',
      curriculum: 'Indian',
      studentName: 'Rahul Verma',
      studentId: '1145',
      teacherName: 'Priya Singh',
      teacherId: '2238',
      timing: '2025-11-04 14:00:00',
      endTime: '2025-11-04 15:00:00',
      bandwidth: '4.2 Mbps',
      cameraStatus: 'Disconnected',
      cameraPermission: 'Denied',
      micStatus: 'Connected',
      micPermission: 'Allowed',
      whiteboard: 'Off',
      browserDevice: 'Firefox; Windows',
      recordingStatus: 'Active',
      pptStatus: 'Mapped',
      status: 'ongoing',
      issues: ['Camera permission denied by user'],
      recordingLink: 'https://recordings.example.com/5489',
      agoraLink: 'https://agora.example.com/5489',
      studentJoiningLink: 'https://class.example.com/student/5489',
      teacherJoiningLink: 'https://class.example.com/teacher/5489'
    },
    {
      sessionId: '5490',
      className: 'Vectors Introduction',
      classId: '12349',
      curriculum: 'International',
      studentName: 'Ananya Gupta',
      studentId: '1146',
      teacherName: 'Rahul Sharma',
      teacherId: '2239',
      timing: '2025-11-04 12:00:00',
      endTime: '2025-11-04 13:00:00',
      bandwidth: 'N/A',
      cameraStatus: 'Not Connected',
      cameraPermission: 'Not Requested',
      micStatus: 'Not Connected',
      micPermission: 'Not Requested',
      whiteboard: 'Off',
      browserDevice: 'Chrome; Mac',
      recordingStatus: 'Not Started',
      pptStatus: 'Mapped',
      status: 'cancelled',
      issues: ['Session cancelled by teacher'],
      recordingLink: 'https://recordings.example.com/5490',
      agoraLink: 'https://agora.example.com/5490',
      studentJoiningLink: 'https://class.example.com/student/5490',
      teacherJoiningLink: 'https://class.example.com/teacher/5490'
    },
    {
      sessionId: '5499',
      className: 'Electric Charges and Coulomb Law',
      classId: '12343',
      curriculum: 'International',
      studentName: 'Prateek Sharma',
      studentId: '1142',
      teacherName: 'Renu Sharma',
      teacherId: '2236',
      timing: '2025-11-04 16:00:00',
      endTime: '2025-11-04 17:00:00',
      bandwidth: 'N/A',
      cameraStatus: 'Not Connected',
      cameraPermission: 'Not Requested',
      micStatus: 'Not Connected',
      micPermission: 'Not Requested',
      whiteboard: 'Off',
      browserDevice: 'Safari; Mac',
      recordingStatus: 'Not Started',
      pptStatus: 'Mapped',
      status: 'scheduled',
      issues: [],
      recordingLink: 'https://recordings.example.com/5499',
      agoraLink: 'https://agora.example.com/5499',
      studentJoiningLink: 'https://class.example.com/student/5499',
      teacherJoiningLink: 'https://class.example.com/teacher/5499'
    },
    {
      sessionId: '5500',
      className: 'Types of Number',
      classId: '12344',
      curriculum: 'Indian',
      studentName: 'Isa Dugar',
      studentId: '1143',
      teacherName: 'Leena Raghuwanshi',
      teacherId: '2237',
      timing: '2025-11-04 18:00:00',
      endTime: '2025-11-04 19:00:00',
      bandwidth: 'N/A',
      cameraStatus: 'Not Connected',
      cameraPermission: 'Not Requested',
      micStatus: 'Not Connected',
      micPermission: 'Not Requested',
      whiteboard: 'Off',
      browserDevice: 'Chrome; Mac',
      recordingStatus: 'Not Started',
      pptStatus: 'Not Mapped',
      status: 'scheduled',
      issues: [],
      recordingLink: 'https://recordings.example.com/5500',
      agoraLink: 'https://agora.example.com/5500',
      studentJoiningLink: 'https://class.example.com/student/5500',
      teacherJoiningLink: 'https://class.example.com/teacher/5500'
    },
    {
      sessionId: '5502',
      className: 'Electrochemistry',
      classId: '12345',
      curriculum: 'International',
      studentName: 'Siddhanth Kumar',
      studentId: '1141',
      teacherName: 'Leena Raghuwanshi',
      teacherId: '2237',
      timing: '2025-11-03 14:00:00',
      endTime: '2025-11-03 15:00:00',
      bandwidth: '2.1 Mbps',
      cameraStatus: 'Connected',
      cameraPermission: 'Allowed',
      micStatus: 'Connected',
      micPermission: 'Allowed',
      whiteboard: 'On',
      browserDevice: 'Chrome; Windows',
      recordingStatus: 'Completed',
      pptStatus: 'Mapped',
      status: 'completed',
      issues: ['Bandwidth fluctuation during session'],
      recordingLink: 'https://recordings.example.com/5502',
      agoraLink: 'https://agora.example.com/5502',
      studentJoiningLink: 'https://class.example.com/student/5502',
      teacherJoiningLink: 'https://class.example.com/teacher/5502'
    },
    {
      sessionId: '5503',
      className: 'Algebra Basics',
      classId: '12346',
      curriculum: 'Indian',
      studentName: 'Divya Damania',
      studentId: '1140',
      teacherName: 'Vivek Kumar Agarwal',
      teacherId: '2234',
      timing: '2025-10-30 15:00:00',
      endTime: '2025-10-30 16:00:00',
      bandwidth: '3.8 Mbps',
      cameraStatus: 'Connected',
      cameraPermission: 'Allowed',
      micStatus: 'Connected',
      micPermission: 'Allowed',
      whiteboard: 'On',
      browserDevice: 'Chrome; Mac',
      recordingStatus: 'Completed',
      pptStatus: 'Mapped',
      status: 'completed',
      issues: ['Audio quality issue'],
      issueType: 'Audio Issue',
      issueText: 'Student reported poor audio quality during the session',
      resolutionText: 'Adjusted audio settings and tested successfully',
      recordingLink: 'https://recordings.example.com/5503',
      agoraLink: 'https://agora.example.com/5503',
      studentJoiningLink: 'https://class.example.com/student/5503',
      teacherJoiningLink: 'https://class.example.com/teacher/5503'
    }
  ];
    return [...originals, ...items];
  };

  const [classData, setClassData] = useState(() => generateSampleData());

  const [studentData, setStudentData] = useState([
    { 
      studentId: '1140', 
      studentName: 'Divya Damania', 
      batch: 'IB-2025-A', 
      subjects: ['Mathematics', 'Physics', 'Chemistry'], 
      primaryTeacher: 'Vivek Kumar Agarwal',
      nvd: {
        toBeSent: true,
        make: 'Apple',
        model: 'iPad Pro 11"',
        serialNumber: 'DMWK2LL/A-001',
        trackingNumber: 'TRK123456789',
        courierName: 'FedEx',
        shippingStatus: 'Dispatched',
        shippedDate: '2025-11-04',
        expectedDelivery: '2025-11-07',
        trackingSteps: [
          { status: 'Dispatched', date: '2025-11-04 10:30', location: 'Mumbai Warehouse', completed: true },
          { status: 'In Transit', date: '2025-11-04 18:45', location: 'Delhi Hub', completed: true },
          { status: 'Out for Delivery', date: '2025-11-06 09:15', location: 'Local Delivery Center', completed: true },
          { status: 'Delivered', date: '', location: 'Student Address', completed: false }
        ]
      }
    },
    { 
      studentId: '1141', 
      studentName: 'Siddhanth Kumar', 
      batch: 'IGCSE-2025-B', 
      subjects: ['Mathematics', 'Chemistry'], 
      primaryTeacher: 'Kushagra Sharma',
      nvd: {
        toBeSent: true,
        make: 'Samsung',
        model: 'Galaxy Tab S8',
        serialNumber: 'SM-X700-002',
        trackingNumber: 'TRK987654321',
        courierName: 'DHL',
        shippingStatus: 'Delivered',
        shippedDate: '2025-11-01',
        expectedDelivery: '2025-11-03',
        deliveredDate: '2025-11-03',
        trackingSteps: [
          { status: 'Dispatched', date: '2025-11-01 14:20', location: 'Bangalore Warehouse', completed: true },
          { status: 'In Transit', date: '2025-11-02 08:30', location: 'Chennai Hub', completed: true },
          { status: 'Out for Delivery', date: '2025-11-03 07:45', location: 'Local Delivery Center', completed: true },
          { status: 'Delivered', date: '2025-11-03 16:30', location: 'Student Address', completed: true }
        ]
      }
    },
    { 
      studentId: '1142', 
      studentName: 'Prateek Sharma', 
      batch: 'IB-2025-A', 
      subjects: ['Physics', 'Chemistry'], 
      primaryTeacher: 'Renu Sharma',
      nvd: {
        toBeSent: true,
        make: 'Apple',
        model: 'MacBook Air M2',
        serialNumber: 'MLY33LL/A-003',
        trackingNumber: 'TRK456789123',
        courierName: 'Blue Dart',
        shippingStatus: 'Delayed',
        shippedDate: '2025-11-02',
        expectedDelivery: '2025-11-05',
        newExpectedDelivery: '2025-11-08',
        trackingSteps: [
          { status: 'Dispatched', date: '2025-11-02 11:15', location: 'Pune Warehouse', completed: true },
          { status: 'In Transit', date: '2025-11-02 20:30', location: 'Mumbai Hub', completed: true },
          { status: 'Delayed', date: '2025-11-05 12:00', location: 'Mumbai Hub', completed: true },
          { status: 'Out for Delivery', date: '', location: 'Local Delivery Center', completed: false }
        ]
      }
    },
    { 
      studentId: '1143', 
      studentName: 'Isa Dugar', 
      batch: 'AP-2025-C', 
      subjects: ['Mathematics'], 
      primaryTeacher: 'Leena Raghuwanshi',
      nvd: {
        toBeSent: true,
        make: 'Microsoft',
        model: 'Surface Pro 9',
        serialNumber: 'SPR9-004',
        trackingNumber: '',
        courierName: '',
        shippingStatus: 'Yet to be Scheduled',
        shippedDate: '',
        expectedDelivery: '',
        trackingSteps: []
      }
    },
    { 
      studentId: '1145', 
      studentName: 'Rahul Verma', 
      batch: 'CBSE-2025-D', 
      subjects: ['Mathematics', 'Physics'], 
      primaryTeacher: 'Priya Singh',
      nvd: {
        toBeSent: false,
        deviceName: '',
        serialNumber: '',
        trackingNumber: '',
        shippingStatus: 'Not to be sent',
        shippedDate: '',
        expectedDelivery: '',
        trackingSteps: []
      }
    }
  ]);

  const getDateRange = () => {
    const now = new Date();
    const start = new Date();
    const end = new Date();
    if (dateFilter === 'today') {
      start.setHours(0,0,0,0);
      end.setHours(23,59,59,999);
      return [start, end];
    }
    if (dateFilter === 'yesterday') {
      const y = new Date(now);
      y.setDate(now.getDate() - 1);
      y.setHours(0,0,0,0);
      const yEnd = new Date(y);
      yEnd.setHours(23,59,59,999);
      return [y, yEnd];
    }
    if (dateFilter === 'tomorrow') {
      const t = new Date(now);
      t.setDate(now.getDate() + 1);
      t.setHours(0,0,0,0);
      const tEnd = new Date(t);
      tEnd.setHours(23,59,59,999);
      return [t, tEnd];
    }
    if (dateFilter === 'current_week') {
      const day = now.getDay();
      const diffToMonday = (day + 6) % 7; // Monday start
      const monday = new Date(now);
      monday.setDate(now.getDate() - diffToMonday);
      monday.setHours(0,0,0,0);
      const sunday = new Date(monday);
      sunday.setDate(monday.getDate() + 6);
      sunday.setHours(23,59,59,999);
      return [monday, sunday];
    }
    if (dateFilter === 'last_week') {
      const day = now.getDay();
      const diffToMonday = (day + 6) % 7;
      const lastMonday = new Date(now);
      lastMonday.setDate(now.getDate() - diffToMonday - 7);
      lastMonday.setHours(0,0,0,0);
      const lastSunday = new Date(lastMonday);
      lastSunday.setDate(lastMonday.getDate() + 6);
      lastSunday.setHours(23,59,59,999);
      return [lastMonday, lastSunday];
    }
    if (dateFilter === 'current_month') {
      const first = new Date(now.getFullYear(), now.getMonth(), 1);
      const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      first.setHours(0,0,0,0);
      last.setHours(23,59,59,999);
      return [first, last];
    }
    if (dateFilter === 'last_month') {
      const first = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const last = new Date(now.getFullYear(), now.getMonth(), 0);
      first.setHours(0,0,0,0);
      last.setHours(23,59,59,999);
      return [first, last];
    }
    if (dateFilter === 'custom' && customStartDate && customEndDate) {
      const s = new Date(customStartDate);
      const e = new Date(customEndDate);
      e.setHours(23,59,59,999);
      return [s, e];
    }
    return [null, null];
  };

  const getStudentStats = (studentId) => {
    const studentClasses = classData.filter(c => c.studentId === studentId);
    return {
      total: studentClasses.length,
      completed: studentClasses.filter(c => c.status === 'completed').length,
      scheduled: studentClasses.filter(c => c.status === 'scheduled').length,
      ongoing: studentClasses.filter(c => c.status === 'ongoing').length,
      cancelled: studentClasses.filter(c => c.status === 'cancelled').length
    };
  };

  const dashboardStats = useMemo(() => {
    const [start, end] = getDateRange();
    let data = classData;
    if (start && end) {
      data = data.filter(item => {
        const t = new Date(item.timing);
        return t >= start && t <= end;
      });
    }

    if (curriculumFilter !== 'all') {
      data = data.filter(item => item.curriculum === curriculumFilter);
    }
    
    // Determine if the selected date range is in the past, today, or future
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const isToday = start && end && start <= today && end >= today;
    const isPast = end && end < today;
    
    return {
      ongoing: isToday ? data.filter(c => c.status === 'ongoing').length : 0,
      scheduled: isPast ? 0 : data.filter(c => c.status === 'scheduled').length,
      completed: data.filter(c => c.status === 'completed').length,
      cancelled: data.filter(c => c.status === 'cancelled').length,
      isToday,
      isPast
    };
  }, [classData, dateFilter, customStartDate, customEndDate, curriculumFilter]);

  const getStatusColor = (status, type) => {
    if (type === 'camera' || type === 'mic') {
      return status === 'Connected' ? 'bg-green-100 text-green-700' : 
             status === 'Muted' ? 'bg-yellow-100 text-yellow-700' : 
             status === 'Disconnected' ? 'bg-red-100 text-red-700' :
             'bg-gray-100 text-gray-600';
    }
    if (type === 'permission') {
      return status === 'Allowed' ? 'bg-green-100 text-green-700' : 
             status === 'Denied' ? 'bg-red-100 text-red-700' :
             'bg-gray-100 text-gray-600';
    }
    if (type === 'recording') {
      return status === 'Active' || status === 'Completed' ? 'bg-green-100 text-green-700' : 
             status === 'Not Started' ? 'bg-yellow-100 text-yellow-700' : 
             'bg-red-100 text-red-700';
    }
    if (type === 'ppt') {
      return status === 'Mapped' ? 'bg-green-100 text-green-700' : 
             'bg-gray-100 text-gray-600';
    }
    if (type === 'whiteboard') {
      return status === 'On' ? 'bg-green-100 text-green-700' : 
             'bg-gray-100 text-gray-600';
    }
  };

  const getRecordingIcon = (status) => {
    if (status === 'Active') return '⏺️';
    if (status === 'Completed') return '✅';
    if (status === 'Error') return '⚠️';
    return '⏹️';
  };

  const getNVDStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Dispatched':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Delayed':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Yet to be Scheduled':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Not to be sent':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getNVDStatusIcon = (status) => {
    switch (status) {
      case 'Delivered':
        return '✅';
      case 'Dispatched':
        return '🚚';
      case 'Delayed':
        return '⏰';
      case 'Yet to be Scheduled':
        return '📅';
      case 'Not to be sent':
        return '❌';
      default:
        return '📦';
    }
  };

  const IssueTypes = [
    'No Issue',
    'Recording Issue',
    'Camera Issue',
    'Mic Issue',
    'Bandwidth Issue',
    'Whiteboard Issue',
    'PPT Issue',
    'Join/Link Issue',
    'Other'
  ];

  const handleSessionCardClick = (status) => {
    if (status === 'ongoing') {
      setActiveTab('live-classes');
    } else {
      setActiveTab('classes');
      setSessionFilter(status);
    }
  };

  const handleSessionIdClick = (sessionId) => {
    // Find the class to determine its status
    const classData = filteredData.find(cls => cls.sessionId === sessionId) || 
                     classData.find(cls => cls.sessionId === sessionId);
    
    if (classData && classData.status === 'ongoing') {
      setActiveTab('live-classes');
      setSessionIdFilter(sessionId);
    } else {
      setActiveTab('classes');
      setSessionIdFilter(sessionId);
      setSessionFilter('all');
    }
  };

  const handleLiveClassSessionIdClick = (sessionId) => {
    setSessionIdFilter(sessionId);
  };

  const handleStudentClick = (studentId, sessionId) => {
    setActiveTab('student');
    setSelectedStudent(studentId);
    setSelectedClassForStudent(sessionId);
  };

  const handleClassClick = (sessionId) => {
    setActiveTab('classes');
    setSearchQuery(sessionId);
  };

  const toggleCardExpansion = (sessionId) => {
    setExpandedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sessionId)) {
        newSet.delete(sessionId);
      } else {
        newSet.add(sessionId);
      }
      return newSet;
    });
  };

  const clearSessionIdFilter = () => {
    setSessionIdFilter(null);
  };

  const getClassPriority = (cls) => {
    if (cls.status !== 'ongoing') return 3; // Non-ongoing classes have lowest priority
    
    // Check mic permissions
    if (cls.micPermission === 'Denied') return 1; // Highest priority
    
    // Check camera permissions
    if (cls.cameraPermission === 'Denied') return 2;
    
    // No issues
    return 3;
  };

  const sortOngoingClassesByPriority = (classes) => {
    return classes.sort((a, b) => {
      const priorityA = getClassPriority(a);
      const priorityB = getClassPriority(b);
      
      if (priorityA !== priorityB) {
        return priorityA - priorityB; // Lower number = higher priority
      }
      
      // If same priority, sort by session ID
      return a.sessionId.localeCompare(b.sessionId);
    });
  };

  const [selectedClassInClasses, setSelectedClassInClasses] = useState(null);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Link copied to clipboard!');
  };

  const runNetworkTest = (sessionId) => {
    alert(`Running network test for session ${sessionId}...`);
  };

  const reloadClass = (sessionId) => {
    alert(`Sent reload signal for session ${sessionId}`);
  };

  const startScreenshare = (sessionId) => {
    alert(`Attempting to start screenshare for session ${sessionId}`);
  };

  const randomizeBandwidthForOngoing = () => {
    setClassData(prev => prev.map(c => {
      if (c.status === 'ongoing') {
        const mbps = (Math.random() * 3 + 1.5).toFixed(1);
        return { ...c, bandwidth: `${mbps} Mbps` };
      }
      return c;
    }));
  };

  const refreshBandwidthForSession = (sessionId) => {
    setClassData(prev => prev.map(c => {
      if (c.sessionId === sessionId && c.status === 'ongoing') {
        const mbps = (Math.random() * 3 + 1.5).toFixed(1);
        return { ...c, bandwidth: `${mbps} Mbps` };
      }
      return c;
    }));
  };

  const addIssueToClass = (sessionId) => {
    const summary = `${issueType}: ${issueText} | Resolution: ${resolutionText}`;
    setClassData(prev => prev.map(c => c.sessionId === sessionId ? { ...c, issues: [...c.issues, summary] } : c));
    // Add session to tagged sessions for highlighting
    setTaggedSessions(prev => new Set([...prev, sessionId]));
    setIssueModalFor(null);
    setIssueType('No Issue');
    setIssueText('NA');
    setResolutionText('NA');
  };

  const presetDateRanges = [
    { key: 'today', label: 'Today' },
    { key: 'yesterday', label: 'Yesterday' },
    { key: 'tomorrow', label: 'Tomorrow' },
    { key: 'current_week', label: 'Current Week' },
    { key: 'last_week', label: 'Last Week' },
    { key: 'current_month', label: 'Current Month' },
    { key: 'last_month', label: 'Last Month' },
    { key: 'custom', label: 'Custom Range' }
  ];


  const filteredStudents = useMemo(() => {
    return studentData.filter(student => 
      searchQuery === '' || 
      student.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.studentId.includes(searchQuery)
    );
  }, [searchQuery]);

  const filteredData = useMemo(() => {
    let filtered = classData.filter(item => {
      const matchesSearch = searchQuery === '' || 
        item.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.teacherName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.className.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sessionId.includes(searchQuery) ||
        item.classId.includes(searchQuery);
      return matchesSearch;
    });

    const [start, end] = getDateRange();
    if (start && end) {
      filtered = filtered.filter(item => {
        const t = new Date(item.timing);
        return t >= start && t <= end;
      });
    }

    if (sessionFilter !== 'all') {
      filtered = filtered.filter(item => item.status === sessionFilter);
    }

    if (curriculumFilter !== 'all') {
      filtered = filtered.filter(item => item.curriculum === curriculumFilter);
    }

    if (sessionIdFilter) {
      filtered = filtered.filter(item => item.sessionId === sessionIdFilter);
    }

    // Sort ongoing classes by priority if filtering for ongoing
    if (sessionFilter === 'ongoing') {
      filtered = sortOngoingClassesByPriority([...filtered]);
    }

    return filtered;
  }, [searchQuery, sessionFilter, dateFilter, customStartDate, customEndDate, classData, curriculumFilter, sessionIdFilter]);

  const dashboardSessions = useMemo(() => {
    const [start, end] = getDateRange();
    let sessions = classData;
    
    if (start && end) {
      sessions = sessions.filter(item => {
        const t = new Date(item.timing);
        return t >= start && t <= end;
      });
    }
    
    return sessions.sort((a, b) => new Date(b.timing) - new Date(a.timing));
  }, [dateFilter, customStartDate, customEndDate, classData]);

  const ongoingClasses = classData.filter(c => c.status === 'ongoing');
  const currentFilterLabel = useMemo(() => {
    let label = presetDateRanges.find(p => p.key === dateFilter)?.label || 'Today';
    if (sessionIdFilter) {
      label += ` • Session: ${sessionIdFilter}`;
    }
    return label;
  }, [dateFilter, sessionIdFilter]);

  // Analytics for Dashboard
  const analytics = useMemo(() => {
    const sessions = dashboardSessions;
    // Students with issues
    const issuesByStudent = new Map();
    const issueTypeCounts = new Map();
    sessions.forEach(s => {
      if (s.issues && s.issues.length) {
        const prev = issuesByStudent.get(s.studentId) || { studentName: s.studentName, count: 0 };
        issuesByStudent.set(s.studentId, { studentName: s.studentName, count: prev.count + s.issues.length });
        s.issues.forEach(it => {
          const type = (it.split(':')[0] || 'Other').trim();
          issueTypeCounts.set(type, (issueTypeCounts.get(type) || 0) + 1);
        });
      }
    });
    const studentsWithIssues = Array.from(issuesByStudent.entries())
      .map(([studentId, v]) => ({ studentId, studentName: v.studentName, count: v.count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
    const topIssues = Array.from(issueTypeCounts.entries())
      .map(([type, count]) => ({ type, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
    return { studentsWithIssues, topIssues };
  }, [dashboardSessions]);

  const renderCompactCard = (cls) => {
    const isExpanded = expandedCards.has(cls.sessionId);
    
    return (
      <div className="bg-white rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-all duration-200">
        {/* Compact View */}
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSessionIdClick(cls.sessionId);
                  }}
                  className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium hover:bg-blue-200 transition-colors"
                >
                  #{cls.sessionId}
                </button>
                <span className={`px-2 py-1 rounded text-xs font-medium flex items-center gap-1 ${
                  cls.status === 'ongoing' ? 'bg-green-100 text-green-700' :
                  cls.status === 'scheduled' ? 'bg-purple-100 text-purple-700' :
                  cls.status === 'completed' ? 'bg-gray-100 text-gray-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {cls.status === 'ongoing' ? '🔴 Live' : cls.status.charAt(0).toUpperCase() + cls.status.slice(1)}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-500 text-xs">Student</p>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStudentClick(cls.studentId, cls.sessionId);
                    }}
                    className="font-medium text-blue-600 hover:text-blue-800 truncate text-left hover:underline"
                  >
                    {cls.studentName}
                  </button>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Teacher</p>
                  <p className="font-medium text-gray-800 truncate">{cls.teacherName}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 ml-4">
              {/* Expand/Collapse Button */}
              <button
                onClick={() => toggleCardExpansion(cls.sessionId)}
                className="p-2 text-gray-600 hover:bg-gray-50 rounded-full transition-colors"
                title={isExpanded ? "Collapse" : "Expand"}
              >
                {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Expanded View */}
        {isExpanded && (
          <div className="border-t border-gray-200 p-4 bg-gray-50">
            <div className="space-y-4">
              {/* Class Details */}
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">{cls.className}</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Class ID:</span>
                    <span className="ml-2 font-medium">{cls.classId}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Curriculum:</span>
                    <span className="ml-2 font-medium">{cls.curriculum}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Timing:</span>
                    <span className="ml-2 font-medium">
                      {new Date(cls.timing).toLocaleTimeString()} - {new Date(cls.endTime).toLocaleTimeString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Bandwidth:</span>
                    <span className="ml-2 font-medium">{cls.bandwidth}</span>
                  </div>
                </div>
              </div>
              
              {/* Technical Status for Ongoing Classes */}
              {cls.status === 'ongoing' && (
                <div>
                  <h5 className="font-medium text-gray-700 mb-2">Technical Status</h5>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(cls.cameraStatus, 'camera')}`}>
                          📷 {cls.cameraStatus}
                        </span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] ${getStatusColor(cls.cameraPermission, 'permission')}`}>
                          {cls.cameraPermission}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(cls.micStatus, 'mic')}`}>
                          🎤 {cls.micStatus}
                        </span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] ${getStatusColor(cls.micPermission, 'permission')}`}>
                          {cls.micPermission}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStatusColor(cls.whiteboard, 'whiteboard')}`}>
                        📝 {cls.whiteboard}
                      </span>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Action Buttons */}
              <div className="flex gap-2 pt-2 border-t border-gray-200">
                {/* Quick Action Links */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    copyToClipboard(cls.recordingLink);
                  }}
                  className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 transition-colors flex items-center gap-1"
                  title="Copy Recording Link"
                >
                  <Video className="w-3 h-3" />
                  Recording
                </button>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    copyToClipboard(cls.studentJoiningLink);
                  }}
                  className="px-3 py-1 bg-green-600 text-white rounded text-xs hover:bg-green-700 transition-colors flex items-center gap-1"
                  title="Copy Student Link"
                >
                  <UserCheck className="w-3 h-3" />
                  Student
                </button>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    copyToClipboard(cls.teacherJoiningLink);
                  }}
                  className="px-3 py-1 bg-orange-600 text-white rounded text-xs hover:bg-orange-700 transition-colors flex items-center gap-1"
                  title="Copy Teacher Link"
                >
                  <GraduationCap className="w-3 h-3" />
                  Teacher
                </button>

                {cls.status === 'ongoing' && (
                  <>
                    <button 
                      onClick={() => runNetworkTest(cls.sessionId)}
                      className="px-3 py-1 bg-purple-600 text-white rounded text-xs hover:bg-purple-700 transition-colors"
                    >
                      Network Test
                    </button>
                    <button 
                      onClick={() => startScreenshare(cls.sessionId)} 
                      className="px-3 py-1 bg-indigo-600 text-white rounded text-xs hover:bg-indigo-700 transition-colors"
                    >
                      Screenshare
                    </button>
                    <button 
                      onClick={() => reloadClass(cls.sessionId)} 
                      className="px-3 py-1 bg-gray-700 text-white rounded text-xs hover:bg-gray-800 transition-colors"
                    >
                      Reload
                    </button>
                  </>
                )}
                <button
                  onClick={() => setIssueModalFor(cls.sessionId)}
                  className="px-3 py-1 bg-white border text-gray-700 rounded text-xs hover:bg-gray-50 transition-colors"
                >
                  Tag Issue
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderLiveClassCard = (cls) => {
    const isExpanded = expandedCards.has(cls.sessionId);
    
    return (
      <div className={`bg-white rounded-lg shadow-md border transition-all duration-200 hover:shadow-lg ${
        taggedSessions.has(cls.sessionId) 
          ? 'border-orange-400 border-2 bg-orange-50' 
          : 'border-gray-200'
      }`}>
        {/* Compact View */}
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLiveClassSessionIdClick(cls.sessionId);
                  }}
                  className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium hover:bg-blue-200 transition-colors"
                >
                  #{cls.sessionId}
                </button>
                <span className="px-2 py-1 rounded text-xs font-medium flex items-center gap-1 bg-green-100 text-green-700">
                  🔴 Live
                  {cls.recordingStatus === 'Active' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(cls.recordingLink, '_blank');
                      }}
                      className="ml-1 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                      title="Recording Active - Click to View"
                    >
                      <Video className="w-3 h-3" />
                    </button>
                  )}
                  {cls.recordingStatus === 'Not Started' && (
                    <div className="ml-1 text-gray-500 relative" title="Recording Not Started">
                      <Video className="w-3 h-3" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-4 h-0.5 bg-red-500 rotate-45"></div>
                      </div>
                    </div>
                  )}
                  {cls.recordingStatus === 'Error' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        alert('Recording Error: Unable to start recording');
                      }}
                      className="ml-1 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                      title="Recording Error - Click for Details"
                    >
                      <AlertCircle className="w-3 h-3" />
                    </button>
                  )}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-500 text-xs">Student</p>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStudentClick(cls.studentId, cls.sessionId);
                    }}
                    className="font-medium text-blue-600 hover:text-blue-800 truncate text-left hover:underline"
                  >
                    {cls.studentName}
                  </button>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Teacher</p>
                  <p className="font-medium text-gray-800 truncate">{cls.teacherName}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 ml-4">
              {/* Expand/Collapse Button */}
              <button
                onClick={() => toggleCardExpansion(cls.sessionId)}
                className="p-2 text-gray-600 hover:bg-gray-50 rounded-full transition-colors"
                title={isExpanded ? "Collapse" : "Expand"}
              >
                {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Expanded View */}
        {isExpanded && (
          <div className="border-t border-gray-200 p-4 bg-gray-50">
            <div className="space-y-4">
              {/* Class Details */}
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">{cls.className}</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Class ID:</span>
                    <span className="ml-2 font-medium">{cls.classId}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Curriculum:</span>
                    <span className="ml-2 font-medium">{cls.curriculum}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Timing:</span>
                    <span className="ml-2 font-medium">
                      {new Date(cls.timing).toLocaleTimeString()} - {new Date(cls.endTime).toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">Bandwidth:</span>
                    <span className="font-medium">{cls.bandwidth}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        refreshBandwidthForSession(cls.sessionId);
                      }}
                      className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                      title="Refresh Bandwidth"
                    >
                      <RefreshCw className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Technical Status */}
              <div>
                <h5 className="font-medium text-gray-700 mb-2">Technical Status</h5>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(cls.cameraStatus, 'camera')}`}>
                        📷 {cls.cameraStatus}
                      </span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] ${getStatusColor(cls.cameraPermission, 'permission')}`}>
                        {cls.cameraPermission}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(cls.micStatus, 'mic')}`}>
                        🎤 {cls.micStatus}
                      </span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] ${getStatusColor(cls.micPermission, 'permission')}`}>
                        {cls.micPermission}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStatusColor(cls.whiteboard, 'whiteboard')}`}>
                      📝 {cls.whiteboard}
                    </span>
                    {/* {cls.recordingStatus !== 'Not Started' && (
                      <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStatusColor(cls.recordingStatus, 'recording')}`}>
                        ⏺️ {cls.recordingStatus}
                      </span>
                    )} */}
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-2 pt-2 border-t border-gray-200">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    copyToClipboard(cls.recordingLink);
                  }}
                  className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 transition-colors flex items-center gap-1"
                  title="Copy Recording Link"
                >
                  <Video className="w-3 h-3" />
                  Recording
                </button>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    copyToClipboard(cls.studentJoiningLink);
                  }}
                  className="px-3 py-1 bg-green-600 text-white rounded text-xs hover:bg-green-700 transition-colors flex items-center gap-1"
                  title="Copy Student Link"
                >
                  <UserCheck className="w-3 h-3" />
                  Student
                </button>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    copyToClipboard(cls.teacherJoiningLink);
                  }}
                  className="px-3 py-1 bg-orange-600 text-white rounded text-xs hover:bg-orange-700 transition-colors flex items-center gap-1"
                  title="Copy Teacher Link"
                >
                  <GraduationCap className="w-3 h-3" />
                  Teacher
                </button>

                {cls.status === 'ongoing' && (
                  <>
                    <button 
                      onClick={() => startScreenshare(cls.sessionId)} 
                      className="px-3 py-1 bg-purple-600 text-white rounded text-xs hover:bg-purple-700 transition-colors"
                    >
                      Screenshare
                    </button>
                    <button 
                      onClick={() => reloadClass(cls.sessionId)} 
                      className="px-3 py-1 bg-gray-700 text-white rounded text-xs hover:bg-gray-800 transition-colors"
                    >
                      Reload
                    </button>
                  </>
                )}
                <button
                  onClick={() => setIssueModalFor(cls.sessionId)}
                  className="px-3 py-1 bg-white border text-gray-700 rounded text-xs hover:bg-gray-50 transition-colors"
                >
                  Tag Issue
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderSessionDetailCard = (cls) => (
    <div className={`border-2 rounded-lg p-4 hover:border-blue-400 transition-colors ${
      taggedSessions.has(cls.sessionId) 
        ? 'border-orange-400 bg-orange-50' 
        : 'border-gray-200'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h4 className="font-semibold text-lg text-gray-800">{cls.className}</h4>
            <button 
              onClick={() => handleSessionIdClick(cls.sessionId)}
              className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium hover:bg-blue-200 transition-colors"
            >
              Session: {cls.sessionId}
            </button>
            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
              {cls.curriculum}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              cls.status === 'ongoing' ? 'bg-blue-100 text-blue-700' :
              cls.status === 'scheduled' ? 'bg-purple-100 text-purple-700' :
              cls.status === 'completed' ? 'bg-green-100 text-green-700' :
              'bg-gray-200 text-gray-700'
            }`}>
              {cls.status.charAt(0).toUpperCase() + cls.status.slice(1)}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-sm">
            <div><span className="text-gray-600">Class ID:</span> <span className="font-medium text-gray-800">{cls.classId}</span></div>
            <div><span className="text-gray-600">Timing:</span> <span className="font-medium text-gray-800">{new Date(cls.timing).toLocaleTimeString()} - {new Date(cls.endTime).toLocaleTimeString()}</span></div>
            <div><span className="text-gray-600">Bandwidth:</span> <span className="font-medium text-gray-800">{cls.bandwidth}</span></div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {cls.status === 'ongoing' && (
            <>
              <button 
                onClick={() => runNetworkTest(cls.sessionId)}
                className="px-3 py-1 bg-green-600 text-white rounded text-xs font-medium hover:bg-green-700 transition-colors"
              >
                Network Test
              </button>
              <button onClick={() => startScreenshare(cls.sessionId)} className="px-3 py-1 bg-purple-600 text-white rounded text-xs font-medium hover:bg-purple-700 transition-colors">Screenshare</button>
              <button onClick={() => reloadClass(cls.sessionId)} className="px-3 py-1 bg-gray-700 text-white rounded text-xs font-medium hover:bg-gray-800 transition-colors">Reload</button>
            </>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-3">
        <div className="bg-gray-50 rounded p-3">
          <p className="text-xs text-gray-600 mb-1">Student Details</p>
          <p className="font-medium text-gray-800">{cls.studentName}</p>
          <p className="text-xs text-gray-500">ID: {cls.studentId}</p>
        </div>
        <div className="bg-gray-50 rounded p-3">
          <p className="text-xs text-gray-600 mb-1">Teacher Details</p>
          <p className="font-medium text-gray-800">{cls.teacherName}</p>
          <p className="text-xs text-gray-500">ID: {cls.teacherId}</p>
        </div>
      </div>

      {cls.status === 'ongoing' && (
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <h4 className="text-sm font-semibold text-gray-700 mb-3">Technical Status</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded text-sm font-medium ${getStatusColor(cls.cameraStatus, 'camera')}`}>📷 {cls.cameraStatus}</span>
                  <span className={`px-2 py-0.5 rounded text-xs ${getStatusColor(cls.cameraPermission, 'permission')}`}>{cls.cameraPermission}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded text-sm font-medium ${getStatusColor(cls.micStatus, 'mic')}`}>🎤 {cls.micStatus}</span>
                  <span className={`px-2 py-0.5 rounded text-xs ${getStatusColor(cls.micPermission, 'permission')}`}>{cls.micPermission}</span>
                </div>
              </div>
              <div className="space-y-2">
                <span className={`inline-block px-3 py-1 rounded text-sm font-medium ${getStatusColor(cls.whiteboard, 'whiteboard')}`}>📝 {cls.whiteboard}</span>
                <span className={`inline-block px-3 py-1 rounded text-sm font-medium ${getStatusColor(cls.recordingStatus, 'recording')}`}>⏺️ {cls.recordingStatus}</span>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm font-medium">📶 {cls.bandwidth}</span>
                  <button 
                    onClick={() => refreshBandwidthForSession(cls.sessionId)}
                    className="px-2 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 transition-colors"
                    title="Refresh Bandwidth"
                  >
                    🔄
                  </button>
                </div>
              </div>
            </div>
          </div>
      )}

      <div className="flex gap-2">
        <button onClick={() => copyToClipboard(cls.recordingLink)} className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 transition-colors flex items-center gap-1">
          <Play className="w-3 h-3" /> Recording
        </button>
        <button onClick={() => copyToClipboard(cls.studentJoiningLink)} className="px-3 py-1 bg-green-600 text-white rounded text-xs hover:bg-green-700 transition-colors flex items-center gap-1">
          <Copy className="w-3 h-3" /> Student Link
        </button>
        <button onClick={() => copyToClipboard(cls.teacherJoiningLink)} className="px-3 py-1 bg-orange-600 text-white rounded text-xs hover:bg-orange-700 transition-colors flex items-center gap-1">
          <Copy className="w-3 h-3" /> Teacher Link
        </button>
      </div>
    </div>
  );



  // Helper functions for NVD management
  const updateStudentNVD = (studentId, updates) => {
    setStudentData(prev => prev.map(student => 
      student.studentId === studentId 
        ? { ...student, nvd: { ...student.nvd, ...updates } }
        : student
    ));
  };

  const updateTrackingStep = (studentId, stepIndex, date) => {
    setStudentData(prev => prev.map(student => 
      student.studentId === studentId 
        ? {
            ...student,
            nvd: {
              ...student.nvd,
              trackingSteps: student.nvd.trackingSteps.map((step, index) =>
                index === stepIndex 
                  ? { ...step, date, completed: !!date }
                  : step
              )
            }
          }
        : student
    ));
  };

  const markAsDelivered = (studentId, deliveredDate) => {
    setStudentData(prev => prev.map(student => 
      student.studentId === studentId 
        ? {
            ...student,
            nvd: {
              ...student.nvd,
              deliveredDate,
              shippingStatus: 'Delivered',
              trackingSteps: student.nvd.trackingSteps.map(step =>
                step.status === 'Delivered' 
                  ? { ...step, date: deliveredDate, completed: true }
                  : step
              )
            }
          }
        : student
    ));
  };

  const calculateTimelineStatus = (student) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const shippedDate = student.nvd.shippedDate ? new Date(student.nvd.shippedDate) : null;
    const expectedDate = student.nvd.expectedDelivery ? new Date(student.nvd.expectedDelivery) : null;
    const deliveredDate = student.nvd.deliveredDate ? new Date(student.nvd.deliveredDate) : null;
    
    if (shippedDate) shippedDate.setHours(0, 0, 0, 0);
    if (expectedDate) expectedDate.setHours(0, 0, 0, 0);
    if (deliveredDate) deliveredDate.setHours(0, 0, 0, 0);

    // Delivered if delivery date <= today's date
    if (deliveredDate && deliveredDate <= today) {
      return 'Delivered';
    }
    
    // Delayed if today's date > expected date
    if (expectedDate && today > expectedDate) {
      return 'Delayed';
    }
    
    // In Transit when today's date > shipped date
    if (shippedDate && today > shippedDate) {
      return 'In Transit';
    }
    
    // Dispatched when shipped date = today's date
    if (shippedDate && shippedDate.getTime() === today.getTime()) {
      return 'Dispatched';
    }
    
    // Default status
    return student.nvd.shippingStatus || 'Yet to be Scheduled';
  };

  const addNewStudent = (studentData) => {
    const newStudent = {
      studentId: studentData.studentId,
      studentName: studentData.studentName,
      batch: studentData.batch || 'Unknown',
      subjects: [],
      primaryTeacher: 'TBD',
      nvd: {
        toBeSent: true,
        make: studentData.make,
        model: studentData.model,
        serialNumber: '',
        trackingNumber: '',
        courierName: '',
        shippingStatus: 'Yet to be Scheduled',
        shippedDate: '',
        expectedDelivery: '',
        trackingSteps: [
          { status: 'Dispatched', date: '', location: 'Warehouse', completed: false },
          { status: 'In Transit', date: '', location: 'Hub', completed: false },
          { status: 'Out for Delivery', date: '', location: 'Local Center', completed: false },
          { status: 'Delivered', date: '', location: 'Student Address', completed: false }
        ]
      }
    };
    setStudentData(prev => [...prev, newStudent]);
  };

  return (
    <>
      {/* Add Student Modal */}
      {showAddStudentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-90vw">
            <h3 className="text-lg font-semibold mb-4">Add NVD Details</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              addNewStudent({
                studentId: formData.get('studentId'),
                studentName: formData.get('studentName'),
                make: 'VAMAA', // Default make
                model: 'SG-VP-S200L' // Default model
              });
              setShowAddStudentModal(false);
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
                  <input name="studentName" type="text" required className="w-full border rounded px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Student ID</label>
                  <input name="studentId" type="text" required className="w-full border rounded px-3 py-2" />
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowAddStudentModal(false)} className="px-4 py-2 border rounded text-gray-700">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Add Student</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit NVD Modal */}
      {editingNVD && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-90vw">
            <h3 className="text-lg font-semibold mb-4">Edit NVD Details</h3>
            {(() => {
              const student = studentData.find(s => s.studentId === editingNVD);
              if (!student) return null;
              return (
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target);
                  updateStudentNVD(editingNVD, {
                    make: formData.get('make'),
                    model: formData.get('model'),
                    serialNumber: formData.get('serialNumber'),
                    trackingNumber: formData.get('trackingNumber'),
                    courierName: formData.get('courierName'),
                    shippedDate: formData.get('shippedDate'),
                    expectedDelivery: formData.get('expectedDelivery')
                  });
                  setEditingNVD(null);
                }}>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Make</label>
                      <select name="make" defaultValue={student.nvd.make} className="w-full border rounded px-3 py-2">
                        <option value="VAMAA">VAMAA</option>
                        <option value="SPARKL">SPARKL</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Model</label>
                      <select name="model" defaultValue={student.nvd.model} className="w-full border rounded px-3 py-2">
                        <option value="SG-VP-S200L">SG-VP-S200L</option>
                        <option value="SG-VP-S600">SG-VP-S600</option>
                        <option value="NVD-SPRKL-20">NVD-SPRKL-20</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Serial Number</label>
                      <input name="serialNumber" type="text" defaultValue={student.nvd.serialNumber} className="w-full border rounded px-3 py-2" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Tracking Number</label>
                      <input name="trackingNumber" type="text" defaultValue={student.nvd.trackingNumber} className="w-full border rounded px-3 py-2" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Courier Name</label>
                      <input name="courierName" type="text" defaultValue={student.nvd.courierName} className="w-full border rounded px-3 py-2" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Shipped Date</label>
                      <input name="shippedDate" type="date" defaultValue={student.nvd.shippedDate} className="w-full border rounded px-3 py-2" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Expected Delivery</label>
                      <input name="expectedDelivery" type="date" defaultValue={student.nvd.expectedDelivery} className="w-full border rounded px-3 py-2" />
                    </div>
                  </div>
                  <div className="flex justify-end gap-3 mt-6">
                    <button type="button" onClick={() => setEditingNVD(null)} className="px-4 py-2 border rounded text-gray-700">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save Changes</button>
                  </div>
                </form>
              );
            })()}
          </div>
        </div>
      )}

      {/* Edit Timeline Modal */}
      {editingTimeline && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-90vw">
            <h3 className="text-lg font-semibold mb-4">Edit Timeline Step</h3>
            {(() => {
              const [studentId, stepIndex] = editingTimeline.split('-');
              const student = studentData.find(s => s.studentId === studentId);
              const step = student?.nvd.trackingSteps[parseInt(stepIndex)];
              if (!student || !step) return null;
              return (
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target);
                  const date = formData.get('date');
                  updateTrackingStep(studentId, parseInt(stepIndex), date);
                  setEditingTimeline(null);
                }}>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Step: {step.status}</label>
                      <p className="text-sm text-gray-500">Location: {step.location}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                      <input 
                        name="date" 
                        type="date" 
                        defaultValue={step.date ? new Date(step.date).toISOString().slice(0, 10) : ''} 
                        className="w-full border rounded px-3 py-2" 
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-3 mt-6">
                    <button type="button" onClick={() => setEditingTimeline(null)} className="px-4 py-2 border rounded text-gray-700">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save Date</button>
                  </div>
                </form>
              );
            })()}
          </div>
        </div>
      )}

      {/* Mark as Delivered Modal */}
      {showDeliveredModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-90vw">
            <h3 className="text-lg font-semibold mb-4">Mark as Delivered</h3>
            {(() => {
              const student = studentData.find(s => s.studentId === showDeliveredModal);
              if (!student) return null;
              return (
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target);
                  const deliveredDate = formData.get('deliveredDate');
                  markAsDelivered(showDeliveredModal, deliveredDate);
                  setShowDeliveredModal(null);
                }}>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Student: {student.studentName}</label>
                      <p className="text-sm text-gray-500">Device: {student.nvd.make} {student.nvd.model}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Delivered Date</label>
                      <input 
                        name="deliveredDate" 
                        type="date" 
                        defaultValue={student.nvd.deliveredDate ? new Date(student.nvd.deliveredDate).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10)} 
                        className="w-full border rounded px-3 py-2" 
                        required
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-3 mt-6">
                    <button type="button" onClick={() => setShowDeliveredModal(null)} className="px-4 py-2 border rounded text-gray-700">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Mark as Delivered</button>
                  </div>
                </form>
              );
            })()}
          </div>
        </div>
      )}

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="flex">
        <div className="w-64 bg-white shadow-xl h-screen sticky top-0">
          <div className="p-6 bg-gradient-to-r from-blue-600 to-purple-600">
            <h1 className="text-2xl font-bold text-white">TechOps</h1>
            <p className="text-blue-100 text-sm mt-1">Monitoring Dashboard</p>
          </div>
          <nav className="p-4 space-y-2">
            {['dashboard', 'live-classes', 'classes', 'student', 'nvd'].map(tab => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  if (tab === 'classes') setSessionFilter('all');
                }}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {tab === 'nvd' ? 'NVD Tracking' : 
                 tab === 'live-classes' ? 'Live Classes' : 
                 tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1 p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="relative max-w-2xl flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by Session ID, Class ID, Student Name, Teacher Name, or Class Name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors shadow-sm"
              />
            </div>
            <div className="relative flex items-center gap-2" ref={dropdownRef}>
              <select
                value={curriculumFilter}
                onChange={(e) => setCurriculumFilter(e.target.value)}
                className="px-3 py-2 bg-white border-2 border-gray-200 rounded-xl text-gray-700 hover:border-blue-500 transition-colors text-sm"
                title="Filter by curriculum"
              >
                <option value="all">All Curriculum</option>
                <option value="International">International</option>
                <option value="Indian">Indian</option>
              </select>
              <button
                onClick={() => setShowDateDropdown(v => !v)}
                className="px-3 py-2 bg-white border-2 border-gray-200 rounded-xl text-gray-700 hover:border-blue-500 transition-colors flex items-center gap-2"
                title="Filter by time"
              >
                <Filter className="w-4 h-4" />
                <span className="text-sm">{currentFilterLabel}</span>
              </button>
              {/* Overall small refresh button */}
              {activeTab === 'dashboard' && (
                <button onClick={randomizeBandwidthForOngoing} title="Refresh data" className="px-3 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
                  Refresh
                </button>
              )}
              {showDateDropdown && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-2">
                  <div className="space-y-1">
                    {presetDateRanges.map(range => (
                      <button
                        key={range.key}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setDateFilter(range.key);
                          if (range.key !== 'custom') {
                            setShowDateDropdown(false);
                          }
                        }}
                        className={`w-full text-left px-3 py-2 rounded hover:bg-gray-100 text-sm ${
                          dateFilter === range.key ? 'bg-gray-100' : ''
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                  {dateFilter === 'custom' && (
                    <div className="mt-2 border-t pt-2 space-y-2">
                      <div className="flex items-center gap-2">
                        <input type="date" value={customStartDate} onChange={(e)=>setCustomStartDate(e.target.value)} className="flex-1 px-2 py-1 border rounded" />
                        <span className="text-gray-500 text-sm">to</span>
                        <input type="date" value={customEndDate} onChange={(e)=>setCustomEndDate(e.target.value)} className="flex-1 px-2 py-1 border rounded" />
                      </div>
                      <div className="flex justify-end gap-2">
                        <button onClick={()=>setShowDateDropdown(false)} className="px-3 py-1.5 text-sm rounded border">Cancel</button>
                        <button onClick={()=>setShowDateDropdown(false)} className="px-3 py-1.5 text-sm rounded bg-blue-600 text-white" disabled={!customStartDate || !customEndDate}>Apply</button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className={`grid gap-4 ${dashboardStats.isToday && !dashboardStats.isPast ? 'grid-cols-4' : dashboardStats.isPast ? 'grid-cols-3' : 'grid-cols-4'}`}>
                {dashboardStats.isToday && (
                  <div 
                    onClick={() => handleSessionCardClick('ongoing')}
                    className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100 text-sm mb-1">Ongoing Session</p>
                        <p className="text-4xl font-bold">{dashboardStats.ongoing}</p>
                      </div>
                      <Users className="w-12 h-12 text-blue-200" />
                    </div>
                  </div>
                )}
                
                {!dashboardStats.isPast && (
                  <div 
                    onClick={() => handleSessionCardClick('scheduled')}
                    className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-100 text-sm mb-1">Scheduled Session</p>
                        <p className="text-4xl font-bold">{dashboardStats.scheduled}</p>
                      </div>
                      <Calendar className="w-12 h-12 text-purple-200" />
                    </div>
                  </div>
                )}
                
                <div 
                  onClick={() => handleSessionCardClick('completed')}
                  className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100 text-sm mb-1">Completed Session</p>
                      <p className="text-4xl font-bold">{dashboardStats.completed}</p>
                    </div>
                    <CheckCircle className="w-12 h-12 text-green-200" />
                  </div>
                </div>
                
                <div 
                  onClick={() => handleSessionCardClick('cancelled')}
                  className="bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl p-6 text-white shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-100 text-sm mb-1">Cancelled Session</p>
                      <p className="text-4xl font-bold">{dashboardStats.cancelled}</p>
                    </div>
                    <XCircle className="w-12 h-12 text-gray-200" />
                  </div>
                </div>
              </div>


              {/* Analytics replacing session details */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">Students with Issues ({currentFilterLabel})</h3>
                    {/* Ongoing specific refresh moved to classes; overall refresh is at the top */}
                  </div>
                  {analytics.studentsWithIssues.length === 0 ? (
                    <p className="text-sm text-gray-500">No issues recorded in this period.</p>
                  ) : (
                    <div className="space-y-2 max-h-[420px] overflow-y-auto">
                      {analytics.studentsWithIssues.map(s => (
                        <div key={s.studentId} className="flex items-center justify-between border rounded-lg p-3">
                          <div className="text-sm">
                            <p className="font-medium text-gray-800">{s.studentName}</p>
                            <p className="text-gray-500">ID: {s.studentId}</p>
                          </div>
                          <span className="text-xs px-2 py-1 rounded bg-red-100 text-red-700 font-medium">{s.count} issue{s.count > 1 ? 's' : ''}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">Top Issues ({currentFilterLabel})</h3>
                  </div>
                  {analytics.topIssues.length === 0 ? (
                    <p className="text-sm text-gray-500">No issue types recorded.</p>
                  ) : (
                    <div className="space-y-2">
                      {analytics.topIssues.map(t => (
                        <div key={t.type} className="flex items-center justify-between border rounded-lg p-3">
                          <span className="text-sm text-gray-800 font-medium">{t.type}</span>
                          <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-700 font-medium">{t.count}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'live-classes' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600 flex items-center gap-2">
                  Showing: <span className="font-medium text-gray-800">Live Classes ({filteredData.filter(cls => cls.status === 'ongoing').length})</span>
                  {sessionIdFilter && (
                    <button
                      onClick={() => setSessionIdFilter(null)}
                      className="flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 rounded text-xs hover:bg-red-200 transition-colors"
                      title="Clear Session Filter"
                    >
                      <XCircle className="w-3 h-3" />
                      Clear Filter (#{sessionIdFilter})
                    </button>
                  )}
                </div>
                <div className="flex gap-3 items-center">
                  <button onClick={randomizeBandwidthForOngoing} className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">Refresh All</button>
                </div>
              </div>

              <div className="space-y-4">
                {(() => {
                  const ongoingClasses = filteredData.filter(cls => cls.status === 'ongoing');
                  const sortedClasses = sortOngoingClassesByPriority([...ongoingClasses]);
                  const todayClasses = 50;
                  
                  const micIssues = sortedClasses.filter(cls => getClassPriority(cls) === 1);
                  const videoIssues = sortedClasses.filter(cls => getClassPriority(cls) === 2);
                  const noIssues = sortedClasses.filter(cls => getClassPriority(cls) === 3);
                  
                  return (
                    <>
                      {micIssues.length > 0 && (
                        <div>
                          <h3 className="text-sm font-semibold text-red-700 mb-3 flex items-center gap-2">
                            🎤 Mic Permission ({micIssues.length})
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {micIssues.map(cls => renderLiveClassCard(cls))}
                          </div>
                        </div>
                      )}
                      
                      {videoIssues.length > 0 && (
                        <div>
                          <h3 className="text-sm font-semibold text-orange-700 mb-3 flex items-center gap-2">
                            📷 Camera Permission ({videoIssues.length})
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {videoIssues.map(cls => renderLiveClassCard(cls))}
                          </div>
                        </div>
                      )}
                      
                      
                      {noIssues.length > 0 && (
                        <div>
                          <h3 className="text-sm font-semibold text-green-700 mb-3 flex items-center gap-2">
                            ✅ No Issues ({noIssues.length})
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {noIssues.map(cls => renderLiveClassCard(cls))}
                          </div>
                        </div>
                      )}
                      
                      {ongoingClasses.length === 0 && (
                        <div className="text-center py-12 text-gray-500">
                          <Video className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                          <p className="text-lg font-medium">No Live Classes</p>
                          <p className="text-sm mt-2">There are no ongoing classes at the moment</p>
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
            </div>
          )}

          {activeTab === 'classes' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600 flex items-center gap-2">
                  Showing: <span className="font-medium text-gray-800">{currentFilterLabel}</span>
                  {(sessionIdFilter || searchQuery || curriculumFilter !== 'all' || dateFilter !== 'today') && (
                    <button 
                      onClick={() => {
                        setSessionIdFilter(null);
                        setSearchQuery('');
                        setCurriculumFilter('all');
                        setDateFilter('today');
                        setSessionFilter('all');
                      }}
                      className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs hover:bg-red-200 transition-colors flex items-center gap-1"
                      title="Clear all filters"
                    >
                      <XCircle className="w-3 h-3" />
                      Clear All Filters
                    </button>
                  )}
                </div>
                <div className="flex gap-3 items-center">
                  <button onClick={randomizeBandwidthForOngoing} className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">Refresh</button>
                  <button onClick={() => setSessionFilter('all')} className={`px-4 py-2 rounded-lg font-medium transition-all ${sessionFilter === 'all' ? 'bg-gray-700 text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'}`}>
                    All ({filteredData.length})
                  </button>
                  {!dashboardStats.isPast && (
                    <button onClick={() => setSessionFilter('scheduled')} className={`px-4 py-2 rounded-lg font-medium transition-all ${sessionFilter === 'scheduled' ? 'bg-purple-600 text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'}`}>
                      Scheduled ({dashboardStats.scheduled})
                    </button>
                  )}
                  <button onClick={() => setSessionFilter('completed')} className={`px-4 py-2 rounded-lg font-medium transition-all ${sessionFilter === 'completed' ? 'bg-green-600 text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'}`}>
                    Completed ({dashboardStats.completed})
                  </button>
                  <button onClick={() => setSessionFilter('cancelled')} className={`px-4 py-2 rounded-lg font-medium transition-all ${sessionFilter === 'cancelled' ? 'bg-gray-600 text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'}`}>
                    Cancelled ({dashboardStats.cancelled})
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {filteredData.filter(cls => cls.status !== 'ongoing').map(cls => renderSessionDetailCard(cls))}
              </div>
            </div>
          )}

          {activeTab === 'student' && (
            <div className="flex gap-6">
              <div className="w-80 bg-white rounded-xl shadow-lg p-6 max-h-[calc(100vh-200px)] overflow-y-auto">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">All Students</h3>
                <div className="space-y-2">
                  {filteredStudents.map(student => {
                    const stats = getStudentStats(student.studentId);
                    return (
                      <button
                        key={student.studentId}
                        onClick={() => {
                          setSelectedStudent(student.studentId);
                          setStudentStatusFilter('all');
                        }}
                        className={`w-full text-left p-3 rounded-lg transition-all ${
                          selectedStudent === student.studentId ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="font-medium">{student.studentName}</p>
                            <p className={`text-xs ${selectedStudent === student.studentId ? 'text-blue-100' : 'text-gray-500'}`}>ID: {student.studentId}</p>
                            <div className="flex gap-2 mt-2 text-xs">
                              <span className={`px-2 py-0.5 rounded ${selectedStudent === student.studentId ? 'bg-blue-500' : 'bg-gray-200 text-gray-700'}`}>Total: {stats.total}</span>
                              <span className={`px-2 py-0.5 rounded ${selectedStudent === student.studentId ? 'bg-green-400 text-green-900' : 'bg-green-100 text-green-700'}`}>✓ {stats.completed}</span>
                              <span className={`px-2 py-0.5 rounded ${selectedStudent === student.studentId ? 'bg-purple-400 text-purple-900' : 'bg-purple-100 text-purple-700'}`}>📅 {stats.scheduled}</span>
                            </div>
                            <div className="mt-1">
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${
                                selectedStudent === student.studentId 
                                  ? 'bg-white bg-opacity-20 text-white' 
                                  : getNVDStatusColor(student.nvd.shippingStatus)
                              }`}>
                                {getNVDStatusIcon(student.nvd.shippingStatus)} NVD: {student.nvd.shippingStatus}
                              </span>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedStudent ? (() => {
                const studentInfo = studentData.find(s => s.studentId === selectedStudent);
                let studentClasses = classData.filter(c => c.studentId === selectedStudent);
                if (studentStatusFilter !== 'all') {
                  studentClasses = studentClasses.filter(c => c.status === studentStatusFilter);
                }
                // Sort to show ongoing sessions at the top
                studentClasses = studentClasses.sort((a, b) => {
                  if (a.status === 'ongoing' && b.status !== 'ongoing') return -1;
                  if (b.status === 'ongoing' && a.status !== 'ongoing') return 1;
                  return new Date(b.timing) - new Date(a.timing); // Then by most recent
                });
                const stats = getStudentStats(selectedStudent);
                return (
                  <div className="flex-1 space-y-6">
                    {/* Student Info and Issues Side by Side */}
                    <div className="grid grid-cols-2 gap-6">
                      {/* Student Info */}
                      <div className="bg-white rounded-xl shadow p-4">
                        <h3 className="text-base font-semibold mb-3 text-gray-800">Student Info</h3>
                        <div className="space-y-3 text-sm">
                          <div><p className="text-gray-500">Name</p><p className="font-medium text-gray-800">{studentInfo.studentName}</p></div>
                          <div><p className="text-gray-500">ID</p><p className="font-medium text-gray-800">{studentInfo.studentId}</p></div>
                          <div><p className="text-gray-500">Batch</p><p className="font-medium text-gray-800">{studentInfo.batch}</p></div>
                          <div><p className="text-gray-500">Primary Teacher</p><p className="font-medium text-gray-800">{studentInfo.primaryTeacher}</p></div>
                        </div>
                        <div className="mt-3">
                          <p className="text-gray-500 text-sm mb-1">Subjects</p>
                          <div className="flex gap-2 flex-wrap">
                            {studentInfo.subjects.map((subject, idx) => (<span key={idx} className="px-2 py-0.5 bg-gray-100 rounded text-xs text-gray-700">{subject}</span>))}
                          </div>
                        </div>
                        
                        {/* NVD Status - Simple Display */}
                        <div className="mt-3">
                          <div className="flex items-center justify-between">
                            <p className="text-gray-500 text-sm">NVD Device Status</p>
                            <button 
                              onClick={() => setActiveTab('nvd')}
                              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors hover:shadow-md ${getNVDStatusColor(studentInfo.nvd.shippingStatus)}`}
                            >
                              {getNVDStatusIcon(studentInfo.nvd.shippingStatus)} {studentInfo.nvd.shippingStatus}
                            </button>
                          </div>
                          {studentInfo.nvd.toBeSent && studentInfo.nvd.make && studentInfo.nvd.model && (
                            <p className="text-xs text-gray-600 mt-1">Device: {studentInfo.nvd.make} {studentInfo.nvd.model}</p>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-3 border-t mt-3">
                          <button 
                            onClick={() => setStudentStatusFilter('all')}
                            className={`text-center p-2 rounded transition-colors ${studentStatusFilter === 'all' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                          >
                            <p className="text-gray-500 text-xs">Total</p>
                            <p className="text-lg font-bold text-gray-800">{stats.total}</p>
                          </button>
                          <button 
                            onClick={() => setStudentStatusFilter('completed')}
                            className={`text-center p-2 rounded transition-colors ${studentStatusFilter === 'completed' ? 'bg-green-50' : 'hover:bg-gray-50'}`}
                          >
                            <p className="text-gray-500 text-xs">Completed</p>
                            <p className="text-lg font-bold text-green-700">{stats.completed}</p>
                          </button>
                          <button 
                            onClick={() => setStudentStatusFilter('scheduled')}
                            className={`text-center p-2 rounded transition-colors ${studentStatusFilter === 'scheduled' ? 'bg-purple-50' : 'hover:bg-gray-50'}`}
                          >
                            <p className="text-gray-500 text-xs">Scheduled</p>
                            <p className="text-lg font-bold text-purple-700">{stats.scheduled}</p>
                          </button>
                          <button 
                            onClick={() => setStudentStatusFilter('cancelled')}
                            className={`text-center p-2 rounded transition-colors ${studentStatusFilter === 'cancelled' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                          >
                            <p className="text-gray-500 text-xs">Cancelled</p>
                            <p className="text-lg font-bold text-gray-700">{stats.cancelled}</p>
                          </button>
                        </div>
                      </div>

                      {/* Student Issues Section */}
                      <div className="bg-white rounded-xl shadow-lg p-4">
                      {(() => {
                        const studentIssues = classData.filter(session => 
                          session.studentId === selectedStudent && 
                          session.issueType !== 'No Issue'
                        );
                        const filteredIssues = studentIssueFilter === 'all' 
                          ? studentIssues 
                          : studentIssues.filter(issue => issue.issueType === studentIssueFilter);
                        
                        const issueTypes = [...new Set(studentIssues.map(issue => issue.issueType))];
                        
                        return (
                          <>
                            <div className="flex items-center justify-between mb-4 border-b pb-2">
                              <h3 className="text-lg font-semibold text-gray-800">
                                Student Issues ({studentIssues.length})
                              </h3>
                              <div className="flex items-center gap-2">
                                {studentIssueFilter !== 'all' && (
                                  <button 
                                    onClick={() => setStudentIssueFilter('all')}
                                    className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                                  >
                                    Clear Filter
                                  </button>
                                )}
                                <select 
                                  value={studentIssueFilter} 
                                  onChange={(e) => setStudentIssueFilter(e.target.value)}
                                  className="text-xs border rounded px-2 py-1"
                                >
                                  <option value="all">All Issues</option>
                                  {issueTypes.map(type => (
                                    <option key={type} value={type}>{type}</option>
                                  ))}
                                </select>
                              </div>
                            </div>
                            
                            <div className="max-h-64 overflow-y-auto">
                              {filteredIssues.length === 0 ? (
                                <p className="text-sm text-gray-500 text-center py-4">
                                  {studentIssueFilter === 'all' ? 'No issues reported for this student.' : `No ${studentIssueFilter} issues found.`}
                                </p>
                              ) : (
                                <div className="space-y-3">
                                  {filteredIssues.map((issue, index) => (
                                    <div key={index} className="border rounded-lg p-3 hover:bg-gray-50 transition-colors">
                                      <div className="flex items-start justify-between mb-2">
                                        <div className="flex-1">
                                          <div className="flex items-center gap-2 mb-1">
                                            <span className="text-sm font-medium text-gray-800">{issue.issueType}</span>
                                            <button
                                              onClick={() => {
                                                setActiveTab('classes');
                                                setSelectedClass(issue.sessionId);
                                              }}
                                              className="text-xs text-blue-600 hover:text-blue-800 hover:underline font-mono"
                                            >
                                              #{issue.sessionId}
                                            </button>
                                          </div>
                                          <p className="text-xs text-gray-600">{issue.issueText}</p>
                                          {issue.resolutionText && issue.resolutionText !== 'NA' && (
                                            <p className="text-xs text-green-600 mt-1">Resolution: {issue.resolutionText}</p>
                                          )}
                                        </div>
                                        <div className="text-right">
                                          <p className="text-xs text-gray-500">{new Date(issue.timing).toLocaleDateString()}</p>
                                          <p className="text-xs text-gray-400">{new Date(issue.timing).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </>
                        );
                      })()}
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6">
                      <div className="flex items-center justify-between mb-4 border-b pb-2">
                        <h3 className="text-lg font-semibold text-gray-800">
                          {studentStatusFilter === 'all' ? 'All Classes' : `${studentStatusFilter.charAt(0).toUpperCase() + studentStatusFilter.slice(1)} Classes`} ({studentClasses.length})
                        </h3>
                        {studentStatusFilter !== 'all' && (
                          <button 
                            onClick={() => setStudentStatusFilter('all')}
                            className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                          >
                            Show All
                          </button>
                        )}
                      </div>
                      <div className="space-y-3 max-h-[600px] overflow-y-auto">
                        {studentClasses.map(cls => (
                          <div key={cls.sessionId} className={`border-2 rounded-lg p-4 hover:border-blue-400 transition-colors cursor-pointer ${selectedClassForStudent === cls.sessionId ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`} onClick={() => handleClassClick(cls.sessionId)}>
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <h4 className="font-semibold text-gray-800">{cls.className}</h4>
                                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    cls.status === 'ongoing' ? 'bg-blue-100 text-blue-700' :
                                    cls.status === 'scheduled' ? 'bg-purple-100 text-purple-700' :
                                    cls.status === 'completed' ? 'bg-green-100 text-green-700' :
                                    'bg-gray-200 text-gray-700'
                                  }`}>{cls.status.charAt(0).toUpperCase() + cls.status.slice(1)}</span>
                                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">{cls.curriculum}</span>
                                </div>
                                <div className="grid grid-cols-3 gap-2 text-sm mb-2">
                                  <div><span className="text-gray-600">Session:</span> <span className="font-medium">{cls.sessionId}</span></div>
                                  <div><span className="text-gray-600">Class ID:</span> <span className="font-medium">{cls.classId}</span></div>
                                  <div><span className="text-gray-600">Teacher:</span> <span className="font-medium">{cls.teacherName}</span></div>
                                </div>
                                <div className="text-sm mb-2"><span className="text-gray-600">Timing:</span> <span className="font-medium">{new Date(cls.timing).toLocaleString()}</span></div>
                                {cls.status === 'ongoing' && (
                                  <div className="bg-gray-50 rounded-lg p-3 mt-2">
                                    <p className="text-xs font-medium text-gray-700 mb-2">Technical Status</p>
                                    <div className="grid grid-cols-3 gap-2">
                                      <div className="flex items-center gap-1">
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(cls.cameraStatus, 'camera')}`}>📷 {cls.cameraStatus}</span>
                                        <span className={`px-1 py-0.5 rounded text-[10px] ${getStatusColor(cls.cameraPermission, 'permission')}`}>{cls.cameraPermission}</span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(cls.micStatus, 'mic')}`}>🎤 {cls.micStatus}</span>
                                        <span className={`px-1 py-0.5 rounded text-[10px] ${getStatusColor(cls.micPermission, 'permission')}`}>{cls.micPermission}</span>
                                      </div>
                                      <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(cls.whiteboard, 'whiteboard')}`}>📝 {cls.whiteboard}</span>
                                      {/* <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(cls.recordingStatus, 'recording')}`}>⏺️ {cls.recordingStatus}</span> */}
                                      <div className="flex items-center gap-1">
                                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">📶 {cls.bandwidth}</span>
                                        <button 
                                          onClick={() => refreshBandwidthForSession(cls.sessionId)}
                                          className="px-1.5 py-0.5 bg-blue-600 text-white rounded text-[10px] hover:bg-blue-700 transition-colors"
                                          title="Refresh Bandwidth"
                                        >
                                          🔄
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>

                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })() : (
                <div className="flex-1 bg-white rounded-xl shadow-lg p-12 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg font-medium">Select a student to view details</p>
                    <p className="text-sm mt-2">Choose a student from the list on the left to see their class history and details</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'nvd' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">NVD Device Tracking</h2>
                  <div className="flex items-center gap-3">
                    {nvdStatusFilter !== 'all' && (
                      <button 
                        onClick={() => setNvdStatusFilter('all')}
                        className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700 transition-colors flex items-center gap-2"
                      >
                        ✕ Clear Filter
                      </button>
                    )}
                    <button 
                      onClick={() => setShowAddStudentModal(true)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" /> Add NVD Details
                    </button>
                  </div>
                </div>

                {/* Status Filter Cards */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                  {[
                    { status: 'Delivered', color: 'green', bgColor: 'bg-green-50', borderColor: 'border-green-200', textColor: 'text-green-700' },
                    { status: 'Dispatched', color: 'blue', bgColor: 'bg-blue-50', borderColor: 'border-blue-200', textColor: 'text-blue-700' },
                    { status: 'Delayed', color: 'yellow', bgColor: 'bg-yellow-50', borderColor: 'border-yellow-200', textColor: 'text-yellow-700' },
                    { status: 'Yet to be Scheduled', color: 'purple', bgColor: 'bg-purple-50', borderColor: 'border-purple-200', textColor: 'text-purple-700' }
                  ].map(({ status, color, bgColor, borderColor, textColor }) => {
                    const count = studentData.filter(s => s.nvd.toBeSent && calculateTimelineStatus(s) === status).length;
                    const isActive = nvdStatusFilter === status;
                    return (
                      <div 
                        key={status}
                        onClick={() => setNvdStatusFilter(status)}
                        className={`${bgColor} ${borderColor} ${isActive ? 'ring-2 ring-blue-500' : ''} border rounded-lg p-4 cursor-pointer hover:shadow-md transition-all`}
                      >
                        <div className="text-center">
                          <div className={`text-3xl font-bold ${textColor} mb-1`}>{count}</div>
                          <p className={`text-sm font-medium ${textColor}`}>{status}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="grid gap-4">
                  {studentData.filter(student => 
                    student.nvd.toBeSent && 
                    (nvdStatusFilter === 'all' || calculateTimelineStatus(student) === nvdStatusFilter)
                  ).map(student => (
                    <div 
                      key={student.studentId} 
                      className={`border rounded-lg p-4 hover:shadow-md transition-shadow ${
                        selectedNVDCard === student.studentId ? 'border-blue-500 bg-blue-50' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                         
                          <div className="flex items-center gap-3 mb-2">
                            <button
                              onClick={() => {
                                setActiveTab('student');
                                setSelectedStudent(student.studentId);
                              }}
                              className="text-lg font-semibold text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                            >
                              {student.studentName}
                            </button>
                            <span className="text-sm text-gray-500">ID: {student.studentId}</span>
                            {/* <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">{student.batch}</span> */}
                          </div>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div><span className="text-gray-500">Make:</span> <span className="font-medium">{student.nvd.make}</span></div>
                            <div><span className="text-gray-500">Model:</span> <span className="font-medium">{student.nvd.model}</span></div>
                          </div>
                          <div className="grid grid-cols-3 gap-4 text-sm mt-2">
                            <div><span className="text-gray-500">Courier:</span> <span className="font-medium">{student.nvd.courierName || 'Not assigned'}</span></div>
                            <div><span className="text-gray-500">Serial Number:</span> <span className="font-medium">{student.nvd.serialNumber}</span></div>
                            <div className="flex items-center gap-2">
                              {/* <span className="text-gray-500">Edit Details:</span> */}
                              
                            </div>
                          </div>
                          
                        </div>
                        <div className='flex gap-4 items-center'>
                           <button 
                                onClick={() => setEditingNVD(student.studentId)}
                                className="px-2 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 transition-colors"
                              >
                                ✏️ Edit
                              </button>
                        <span className={`px-3 py-2 rounded-full text-sm font-medium border ${getNVDStatusColor(calculateTimelineStatus(student))}`}>
                          {getNVDStatusIcon(calculateTimelineStatus(student))} {calculateTimelineStatus(student)}
                        </span>
                        
                        </div>
                      </div>

                      {student.nvd.trackingNumber && (
                        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div><span className="text-gray-500">Tracking Number:</span> <span className="font-medium font-mono">{student.nvd.trackingNumber}</span></div>
                            <div><span className="text-gray-500">Shipped Date:</span> <span className="font-medium">{student.nvd.shippedDate ? new Date(student.nvd.shippedDate).toLocaleDateString() : 'Not shipped'}</span></div>
                            <div><span className="text-gray-500">Expected Delivery:</span> <span className="font-medium">{student.nvd.expectedDelivery ? new Date(student.nvd.expectedDelivery).toLocaleDateString() : 'TBD'}</span></div>
                            {student.nvd.deliveredDate && (
                              <div><span className="text-gray-500">Delivered Date:</span> <span className="font-medium text-green-600">{new Date(student.nvd.deliveredDate).toLocaleDateString()}</span></div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Tracking ID Display */}
                      <div className="border-t pt-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-sm font-semibold text-gray-700">Tracking ID</h4>
                          {calculateTimelineStatus(student) !== 'Delivered' && (
                            <button 
                              onClick={() => setShowDeliveredModal(student.studentId)}
                              className="px-3 py-1 bg-green-600 text-white rounded text-xs hover:bg-green-700 transition-colors"
                            >
                              📦 Mark as Delivered
                            </button>
                          )}
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-sm font-medium text-gray-700">Tracking Number:</span>
                            <span className="font-mono text-sm bg-white px-2 py-1 rounded border">
                              {student.nvd.trackingNumber || 'Not assigned'}
                            </span>
                          </div>
                          
                          {/* Dynamic Timeline Status */}
                          <div className="flex items-center justify-between">
                            {[
                              { status: 'Dispatched', location: 'Bangalore Warehouse' },
                              { status: 'In Transit', location: 'Chennai Hub' },
                              { status: 'Out for Delivery', location: 'Local Delivery Center' },
                              { status: 'Delivered', location: 'Student Address' }
                            ].map((step, index) => {
                              const currentStatus = calculateTimelineStatus(student);
                              const statusOrder = ['Dispatched', 'In Transit', 'Out for Delivery', 'Delivered'];
                              const currentIndex = statusOrder.indexOf(currentStatus);
                              const isCompleted = index <= currentIndex;
                              const isActive = index === currentIndex;
                              
                              return (
                                <div key={index} className="flex flex-col items-center flex-1">
                                  <div className={`w-4 h-4 rounded-full mb-2 ${
                                    isCompleted ? 'bg-green-500' : isActive ? 'bg-yellow-500' : 'bg-gray-300'
                                  }`}></div>
                                  <div className="text-center">
                                    <p className={`text-xs font-medium ${
                                      isCompleted ? 'text-gray-800' : isActive ? 'text-yellow-700' : 'text-gray-500'
                                    }`}>
                                      {step.status}
                                    </p>
                                    <p className="text-xs text-gray-500">{step.location}</p>
                                    {step.status === 'Dispatched' && student.nvd.shippedDate && (
                                      <p className="text-xs text-gray-400 mt-1">
                                        {new Date(student.nvd.shippedDate).toLocaleDateString()}
                                      </p>
                                    )}
                                    {step.status === 'Delivered' && student.nvd.deliveredDate && (
                                      <p className="text-xs text-gray-400 mt-1">
                                        {new Date(student.nvd.deliveredDate).toLocaleDateString()}
                                      </p>
                                    )}
                                  </div>
                                  {index < 3 && (
                                    <div className={`absolute h-0.5 w-full top-2 left-1/2 transform -translate-y-1/2 ${
                                      index < currentIndex ? 'bg-green-500' : 'bg-gray-300'
                                    }`} style={{zIndex: -1}}></div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      </div>
    </>
  );
};

export default TechOpsDashboard;