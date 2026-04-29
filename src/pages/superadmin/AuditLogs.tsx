import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { ShieldAlert, Search, Download } from 'lucide-react';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';

export function AuditLogs() {
  const logs = [
      { id: 'LOG-001', user: 'admin_academic', action: 'Approved Results', target: 'CSE201', time: '2024-01-12 10:30 AM', ip: '192.168.1.10' },
      { id: 'LOG-002', user: 'admin_finance', action: 'Cleared Dues', target: 'USR-10063', time: '2024-01-12 11:15 AM', ip: '192.168.1.12' },
      { id: 'LOG-003', user: 'superadmin', action: 'Updated Config', target: 'System Settings', time: '2024-01-11 09:00 AM', ip: '192.168.1.5' },
      { id: 'LOG-004', user: 'admin_registrar', action: 'Issued Certificate', target: 'USR-9982', time: '2024-01-11 02:45 PM', ip: '192.168.1.15' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">System Audit Logs</h1>
        <p className="text-gray-500 mt-1">Track all critical system actions and security events.</p>
      </div>

      <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input placeholder="Search logs..." className="pl-9" />
          </div>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export Logs
          </Button>
      </div>

      <Card>
          <CardContent className="p-0">
              <Table>
                  <TableHeader>
                      <TableRow>
                          <TableHead>Log ID</TableHead>
                          <TableHead>User Role</TableHead>
                          <TableHead>Action</TableHead>
                          <TableHead>Target</TableHead>
                          <TableHead>Timestamp</TableHead>
                          <TableHead>IP Address</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {logs.map(log => (
                          <TableRow key={log.id}>
                              <TableCell className="font-mono text-xs text-gray-500">{log.id}</TableCell>
                              <TableCell>
                                  <Badge variant="outline" className="font-mono">{log.user}</Badge>
                              </TableCell>
                              <TableCell className="font-medium">{log.action}</TableCell>
                              <TableCell>{log.target}</TableCell>
                              <TableCell className="text-sm text-gray-500">{log.time}</TableCell>
                              <TableCell className="text-xs text-gray-400 font-mono">{log.ip}</TableCell>
                          </TableRow>
                      ))}
                  </TableBody>
              </Table>
          </CardContent>
      </Card>
    </div>
  );
}
