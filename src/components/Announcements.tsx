import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Megaphone } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { announcementsApi } from '@/services/api';
import { Announcement } from '@/types';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import NewBadge from '@/components/ui/new-badge';
import { useNewContent, useNewContentCount } from '@/hooks/useNewContent';

const AnnouncementItem = ({ announcement }: { announcement: Announcement }) => {
  const { isNew } = useNewContent(`announcement-${announcement.id}`, 'announcements');

  return (
    <div 
      key={announcement.id} 
      className={`p-3 rounded-xl border ${announcement.important ? 'bg-wisesemi-light border-wisesemi/30' : 'bg-slate-50/70 border-slate-100'}`}
    >
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-2">
          <h3 className="font-medium text-wisesemi-dark">{announcement.title}</h3>
          <NewBadge show={isNew} size="sm" />
        </div>
        <span className="text-xs text-gray-500">{announcement.date}</span>
      </div>
      <div className="text-sm text-gray-600 mt-1 prose prose-sm max-w-none">
        <ReactMarkdown 
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({ href, children, ...props }) => (
              <a 
                href={href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-wisesemi hover:text-wisesemi-dark underline"
                {...props}
              >
                {children}
              </a>
            ),
            p: ({ children }) => <p className="whitespace-pre-line">{children}</p>
          }}
        >
          {announcement.description}
        </ReactMarkdown>
      </div>
    </div>
  );
};

const Announcements = () => {
  const { data: announcements = [], isLoading, error } = useQuery({
    queryKey: ['announcements'],
    queryFn: announcementsApi.getAll
  });

  const announcementIds = announcements.map((a: Announcement) => `announcement-${a.id}`);
  const newCount = useNewContentCount(announcementIds, 'announcements');

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-wisesemi-dark flex items-center">
            <Megaphone className="h-5 w-5 mr-2 text-wisesemi" />
            Announcements
            {newCount > 0 && (
              <span className="ml-2 text-sm bg-destructive text-destructive-foreground px-2 py-1 rounded-full">
                {newCount} new
              </span>
            )}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse p-3 rounded-lg bg-muted h-20"></div>
            ))}
          </div>
        ) : error ? (
          <div className="text-destructive text-center py-4">
            Failed to load announcements
          </div>
        ) : (
          <div className="space-y-4">
            {announcements.map((announcement: Announcement) => (
              <AnnouncementItem key={announcement.id} announcement={announcement} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default Announcements;
