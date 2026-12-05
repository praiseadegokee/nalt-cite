import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";

import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import CitationGenerator from "@/pages/CitationGenerator";
import Glossary from "@/pages/Glossary";
import AddGlossaryTerm from "@/pages/AddGlossaryTerm";
import AdminGlossary from "@/pages/AdminGlossary";
import FAQPage from "@/pages/FAQ";
import AdminFAQ from "@/pages/AdminFAQ";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import Resources from "@/pages/Resources";
import FileUpload from "@/pages/FileUpload";
import AdminBlogPosts from "@/pages/AdminBlogPosts";
import AdminDashboard from "@/pages/AdminDashboard";
import Chat from "@/pages/Chat";
import About from "@/pages/About";
import NotFound from "@/pages/not-found";
import AdminGuard from "@/components/AdminGuard";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/citation-generator" component={CitationGenerator} />
        <Route path="/generate" component={CitationGenerator} />
        <Route path="/chat" component={Chat} />
        <Route path="/glossary" component={Glossary} />
        <Route path="/faq" component={FAQPage} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:id" component={BlogPost} />
        <Route path="/resources" component={Resources} />
        <Route path="/about" component={About} />
        <Route path="/admin">
          {() => (
            <AdminGuard>
              <AdminDashboard />
            </AdminGuard>
          )}
        </Route>
        <Route path="/upload">
          {() => (
            <AdminGuard>
              <FileUpload />
            </AdminGuard>
          )}
        </Route>
        <Route path="/admin/upload">
          {() => (
            <AdminGuard>
              <FileUpload />
            </AdminGuard>
          )}
        </Route>
        <Route path="/admin/blog">
          {() => (
            <AdminGuard>
              <AdminBlogPosts />
            </AdminGuard>
          )}
        </Route>
        <Route path="/admin/glossary">
          {() => (
            <AdminGuard>
              <AdminGlossary />
            </AdminGuard>
          )}
        </Route>
        <Route path="/admin/glossary/add">
          {() => (
            <AdminGuard>
              <AddGlossaryTerm />
            </AdminGuard>
          )}
        </Route>
        <Route path="/admin/faq">
          {() => (
            <AdminGuard>
              <AdminFAQ />
            </AdminGuard>
          )}
        </Route>
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
