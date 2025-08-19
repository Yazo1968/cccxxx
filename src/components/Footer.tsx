const Footer = () => {
  return (
    <footer className="h-footer border-t bg-card px-6 flex items-center justify-center">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <img 
          src="/rwa-logo.svg" 
          alt="RW Armstrong" 
          className="h-6 w-auto"
        />
        <span>© 2025 RW Armstrong. All rights reserved.</span>
      </div>
    </footer>
  );
};

export default Footer;