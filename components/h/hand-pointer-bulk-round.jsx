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

.dqy8y8ccg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22 11v5a6 6 0 0 1-6 6h-4c-1.039 0-1.992-.578-2.707-1.293l-6-6c-.945-.945-1.233-2.271-.653-3.492c.163-.343.384-.655.653-.922c.267-.269.579-.49.922-.653a3 3 0 0 1 2.364-.099c.425.167.806.43 1.128.752l.293.293V5a3 3 0 1 1 6 0v2h1c1.025 0 1.978.521 2.529 1.385A3 3 0 0 1 22 11");
}

.qc85izdei {
  d: path("M8 10.586V5a3 3 0 1 1 6 0v2.171a3 3 0 0 1 3.529 1.214A3 3 0 0 1 22 11v5a6 6 0 0 1-6 6h-4c-1.039 0-1.992-.578-2.707-1.293l-6-6c-.945-.945-1.233-2.271-.653-3.492c.163-.343.384-.655.653-.922c.267-.269.579-.49.922-.653a3 3 0 0 1 2.364-.099c.425.167.806.43 1.128.752ZM12 10V5a1 1 0 0 0-2 0v8a1.002 1.002 0 0 1-1.707.707l-2-2c-.49-.49-1.097-.489-1.586 0a1.18 1.18 0 0 0-.365.758c-.019.321.144.607.365.828l6 6c.313.312.825.707 1.293.707h4a4 4 0 0 0 4-4v-5a1 1 0 0 0-2 0v2a1 1 0 0 1-2 0v-3a1 1 0 0 0-2 0v3a1 1 0 0 1-2 0Z");
}
</style><g class="cuyn6tgcc"><path class="dqy8y8ccg"/><path class="qc85izdei"/></g>`,
		"fallback": "coolicons:hand-pointer-bulk-round",
	});
}

export default Component;
