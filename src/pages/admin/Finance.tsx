import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Search, DollarSign, Download, CheckCircle, XCircle, CreditCard, Tag, Plus, Trash2, Edit } from 'lucide-react';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';

// --- MOCK DATA ---

const PAYMENTS = [
    { id: "TRX-9981", student: "Md. Mizanur Rahman", amount: "12,500", date: "2024-01-10", type: "Tuition Fee", status: "Verified" },
    { id: "TRX-9982", student: "Sarah Khan", amount: "8,000", date: "2024-01-11", type: "Semester Fee", status: "Pending" },
    { id: "TRX-9983", student: "Arafat Hossain", amount: "12,500", date: "2024-01-12", type: "Tuition Fee", status: "Verified" },
    { id: "TRX-9984", student: "Nusrat Jahan", amount: "5,000", date: "2024-01-12", type: "Lab Fee", status: "Rejected" },
    { id: "TRX-9985", student: "Karim Uddin", amount: "12,500", date: "2024-01-13", type: "Tuition Fee", status: "Pending" },
];

const FEES = [
    { id: 1, name: "Tuition Fee (Regular)", amount: 4500, unit: "per credit", dept: "All" },
    { id: 2, name: "Admission Fee", amount: 25000, unit: "one time", dept: "All" },
    { id: 3, name: "Lab Fee (CSE)", amount: 3000, unit: "per semester", dept: "CSE" },
    { id: 4, name: "Student Activity Fee", amount: 2000, unit: "per semester", dept: "All" },
];

const WAIVERS = [
    { id: "W-101", student: "Rizwan Ahmed", id_num: "2023200010063", cgpa: 3.95, type: "Merit (100%)", status: "Pending", document: "Result_Sheet.pdf" },
    { id: "W-102", student: "Arafat Hossain", id_num: "2023200010064", cgpa: 3.50, type: "Need Based (20%)", status: "Approved", document: "Income_Statement.pdf" },
    { id: "W-103", student: "Nusrat Jahan", id_num: "2023200010065", cgpa: 3.20, type: "Sibling Waiver (25%)", status: "Rejected", document: "Birth_Cert.pdf" },
];

const PAYROLL = [
    { id: "EMP-001", name: "Dr. Sarah Karim", designation: "Professor", dept: "CSE", salary: 150000, status: "Paid", month: "January 2024" },
    { id: "EMP-002", name: "Dr. Rahman", designation: "Assoc. Professor", dept: "EEE", salary: 120000, status: "Pending", month: "January 2024" },
    { id: "EMP-003", name: "Ms. Ayesha", designation: "Lecturer", dept: "English", salary: 60000, status: "Paid", month: "January 2024" },
    { id: "EMP-004", name: "Mr. John Doe", designation: "Admin Officer", dept: "Registrar", salary: 45000, status: "Pending", month: "January 2024" },
];

export function AdminFinance() {
  const [search, setSearch] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  
  // Determine active tab from URL
  const getTabFromPath = () => {
      const path = location.pathname;
      if (path.includes('/fees')) return 'fees';
      if (path.includes('/waivers')) return 'waivers';
      if (path.includes('/payroll')) return 'payroll';
      return 'transactions';
  };

  const [activeTab, setActiveTab] = useState(getTabFromPath());

  useEffect(() => {
      setActiveTab(getTabFromPath());
  }, [location.pathname]);

  const handleTabChange = (value: string) => {
      setActiveTab(value);
      if (value === 'transactions') navigate('/admin/finance');
      else navigate(`/admin/finance/${value}`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
       <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Finance Management</h1>
        <p className="text-muted-foreground">Verify payments, manage waivers, payroll, and fee structures.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
         <Card className="bg-green-50 border-green-100">
            <CardContent className="p-6">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-100 rounded-full text-green-700">
                     <DollarSign className="h-6 w-6" />
                  </div>
                  <div>
                     <p className="text-sm font-medium text-green-800">Revenue (YTD)</p>
                     <h2 className="text-2xl font-bold text-green-900">৳ 4.25M</h2>
                  </div>
               </div>
            </CardContent>
         </Card>
         <Card className="bg-blue-50 border-blue-100">
            <CardContent className="p-6">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-100 rounded-full text-blue-700">
                     <CheckCircle className="h-6 w-6" />
                  </div>
                  <div>
                     <p className="text-sm font-medium text-blue-800">Pending TRX</p>
                     <h2 className="text-2xl font-bold text-blue-900">23</h2>
                  </div>
               </div>
            </CardContent>
         </Card>
         <Card className="bg-purple-50 border-purple-100">
            <CardContent className="p-6">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-purple-100 rounded-full text-purple-700">
                     <Tag className="h-6 w-6" />
                  </div>
                  <div>
                     <p className="text-sm font-medium text-purple-800">Active Waivers</p>
                     <h2 className="text-2xl font-bold text-purple-900">145</h2>
                  </div>
               </div>
            </CardContent>
         </Card>
         <Card className="bg-orange-50 border-orange-100">
            <CardContent className="p-6">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-orange-100 rounded-full text-orange-700">
                     <CreditCard className="h-6 w-6" />
                  </div>
                  <div>
                     <p className="text-sm font-medium text-orange-800">Payroll Due</p>
                     <h2 className="text-2xl font-bold text-orange-900">৳ 1.8M</h2>
                  </div>
               </div>
            </CardContent>
         </Card>
      </div>

      <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-4">
        <TabsList>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="fees">Fee Structures</TabsTrigger>
            <TabsTrigger value="waivers">Waiver Requests</TabsTrigger>
            <TabsTrigger value="payroll">Payroll</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="space-y-4">
            <div className="flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                    <Input 
                        placeholder="Search transaction ID..." 
                        className="pl-9" 
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
                <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" /> Export Report
                </Button>
            </div>
            <TransactionsTable search={search} />
        </TabsContent>

        <TabsContent value="fees" className="space-y-4">
            <div className="flex justify-between items-center">
                 <h3 className="text-lg font-medium">Current Fee Structure (Spring 2024)</h3>
                 <Button className="bg-[#800000] hover:bg-[#600000]"><Plus className="mr-2 h-4 w-4" /> Add Fee Item</Button>
            </div>
            <FeesTable />
        </TabsContent>

        <TabsContent value="waivers" className="space-y-4">
             <div className="flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                    <Input placeholder="Search student..." className="pl-9" />
                </div>
            </div>
            <WaiversTable />
        </TabsContent>

        <TabsContent value="payroll" className="space-y-4">
            <div className="flex justify-between items-center">
                 <h3 className="text-lg font-medium">Faculty & Staff Payroll</h3>
                 <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Process Batch Payment</Button>
            </div>
            <PayrollTable />
        </TabsContent>
      </Tabs>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function TransactionsTable({ search }: { search: string }) {
    const filtered = PAYMENTS.filter(p => p.id.toLowerCase().includes(search.toLowerCase()) || p.student.toLowerCase().includes(search.toLowerCase()));

    const handleAction = (id: string, action: string) => {
      toast.success(`Payment ${id} marked as ${action}`);
    };

    return (
        <Card>
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Transaction ID</TableHead>
                            <TableHead>Student</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Amount</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filtered.map(trx => (
                            <TableRow key={trx.id}>
                                <TableCell className="font-mono font-medium">{trx.id}</TableCell>
                                <TableCell>{trx.student}</TableCell>
                                <TableCell>{trx.type}</TableCell>
                                <TableCell className="font-bold">৳ {trx.amount}</TableCell>
                                <TableCell>{trx.date}</TableCell>
                                <TableCell>
                                    <Badge className={
                                        trx.status === 'Verified' ? 'bg-green-100 text-green-800' : 
                                        trx.status === 'Rejected' ? 'bg-red-100 text-red-800' : 
                                        'bg-yellow-100 text-yellow-800'
                                    }>{trx.status}</Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    {trx.status === 'Pending' && (
                                        <div className="flex justify-end gap-2">
                                            <Button size="sm" variant="outline" className="text-green-600 hover:bg-green-50 border-green-200" onClick={() => handleAction(trx.id, 'Verified')}>
                                                Approve
                                            </Button>
                                            <Button size="sm" variant="outline" className="text-red-600 hover:bg-red-50 border-red-200" onClick={() => handleAction(trx.id, 'Rejected')}>
                                                Reject
                                            </Button>
                                        </div>
                                    )}
                                    {trx.status !== 'Pending' && <span className="text-gray-400 text-sm">No actions</span>}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}

function FeesTable() {
    return (
        <Card>
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Fee Name</TableHead>
                            <TableHead>Amount (BDT)</TableHead>
                            <TableHead>Unit</TableHead>
                            <TableHead>Applicable Dept</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {FEES.map(fee => (
                            <TableRow key={fee.id}>
                                <TableCell className="font-medium">{fee.name}</TableCell>
                                <TableCell className="font-bold">৳ {fee.amount.toLocaleString()}</TableCell>
                                <TableCell className="text-gray-500">{fee.unit}</TableCell>
                                <TableCell><Badge variant="outline">{fee.dept}</Badge></TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

function WaiversTable() {
    return (
        <Card>
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Waiver ID</TableHead>
                            <TableHead>Student</TableHead>
                            <TableHead>CGPA</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Document</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {WAIVERS.map(w => (
                            <TableRow key={w.id}>
                                <TableCell className="font-mono text-xs">{w.id}</TableCell>
                                <TableCell>
                                    <div className="font-medium">{w.student}</div>
                                    <div className="text-xs text-gray-500">{w.id_num}</div>
                                </TableCell>
                                <TableCell className="font-bold">{w.cgpa}</TableCell>
                                <TableCell>{w.type}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-1 text-blue-600 cursor-pointer hover:underline text-sm">
                                        <Tag className="h-3 w-3" />
                                        {w.document}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge className={
                                        w.status === 'Approved' ? 'bg-green-100 text-green-800' : 
                                        w.status === 'Rejected' ? 'bg-red-100 text-red-800' : 
                                        'bg-yellow-100 text-yellow-800'
                                    }>{w.status}</Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    {w.status === 'Pending' && (
                                        <div className="flex justify-end gap-2">
                                            <Button size="sm" className="bg-green-600 hover:bg-green-700 h-8">Approve</Button>
                                            <Button size="sm" variant="outline" className="text-red-600 h-8">Reject</Button>
                                        </div>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

function PayrollTable() {
     return (
        <Card>
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Employee ID</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Department</TableHead>
                            <TableHead>Month</TableHead>
                            <TableHead>Salary</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {PAYROLL.map(p => (
                            <TableRow key={p.id}>
                                <TableCell className="font-mono text-xs">{p.id}</TableCell>
                                <TableCell>
                                    <div className="font-medium">{p.name}</div>
                                    <div className="text-xs text-gray-500">{p.designation}</div>
                                </TableCell>
                                <TableCell>{p.dept}</TableCell>
                                <TableCell>{p.month}</TableCell>
                                <TableCell className="font-bold">৳ {p.salary.toLocaleString()}</TableCell>
                                <TableCell>
                                    <Badge className={p.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                                        {p.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    {p.status === 'Pending' ? (
                                        <Button size="sm" variant="outline" className="border-green-200 text-green-700 hover:bg-green-50">Disburse</Button>
                                    ) : (
                                        <Button size="sm" variant="ghost" disabled>Paid</Button>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
