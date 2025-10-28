type BreadcrumbProps = {
  items: { label: string; href?: string }[];
};

const Breadcrumb = ({ items }: BreadcrumbProps) => {
  return (
    <nav className="flex text-gray-700 text-sm" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-3">
        {items.map((item, index) => (
          <li key={index} className="inline-flex items-center gap-3">
            {index !== 0 && "/"}
            {item.href ? (
              <a href={item.href} className="text-blue-600">
                {item.label}
              </a>
            ) : (
              <span className="text-blue-600">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
