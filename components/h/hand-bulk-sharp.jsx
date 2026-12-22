import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.e8s2gzh5h {
  d: path("M8 10.586V7a3 3 0 0 1 4.105-2.79A3.001 3.001 0 0 1 18 5v.171A3 3 0 0 1 22 8v8a6 6 0 0 1-6 6h-4c-1.039 0-1.992-.578-2.707-1.293l-6-6c-.945-.945-1.233-2.271-.653-3.492c.163-.343.384-.655.653-.922c.267-.269.579-.49.922-.653a3 3 0 0 1 2.364-.099c.425.167.806.43 1.128.752ZM12 7a1 1 0 0 0-2 0v6a1.002 1.002 0 0 1-1.707.707l-2-2c-.49-.49-1.097-.489-1.586 0a1.18 1.18 0 0 0-.365.758c-.019.321.144.607.365.828l6 6c.313.312.825.707 1.293.707h4a4 4 0 0 0 4-4V8a1 1 0 0 0-2 0v4a1 1 0 0 1-2 0V5a1 1 0 0 0-2 0v7a1 1 0 0 1-2 0Z");
}

.slcc5xbme {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 5a3 3 0 0 1 3 3v8a6 6 0 0 1-6 6h-4c-1.039 0-1.992-.578-2.707-1.293l-6-6c-.945-.945-1.233-2.271-.653-3.492c.163-.343.384-.655.653-.922c.267-.269.579-.49.922-.653a3 3 0 0 1 2.364-.099c.425.167.806.43 1.128.752l.293.293V7a3 3 0 0 1 4.105-2.79A3.001 3.001 0 0 1 18 5Z");
}
</style><g class="cuyn6tgcc"><path class="slcc5xbme"/><path class="e8s2gzh5h"/></g>`,
		"fallback": "coolicons:hand-bulk-sharp",
	});
}

export default Component;
