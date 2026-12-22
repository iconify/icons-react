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

.guxls2-6m {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m13.707 15.707l-4.586 4.586a1.582 1.582 0 0 1-2.663-1.462l1.24-5.584A.202.202 0 0 0 7.5 13a1.974 1.974 0 0 1-1.805-2.777l2.863-6.441A3 3 0 0 1 11.3 2H15a2.162 2.162 0 0 1 1.876 3.233L14.861 8.76A.16.16 0 0 0 15 9h1a1.827 1.827 0 0 1 1.293 3.121Z");
}

.nzsjaq23b {
  d: path("M9.121 20.293a1.582 1.582 0 0 1-2.663-1.462l1.24-5.584A.202.202 0 0 0 7.5 13a1.974 1.974 0 0 1-1.805-2.777l2.863-6.441A3 3 0 0 1 11.3 2H15a2.162 2.162 0 0 1 1.876 3.233L14.861 8.76A.16.16 0 0 0 15 9h1a1.827 1.827 0 0 1 1.293 3.121ZM15.586 11H15a2.162 2.162 0 0 1-1.876-3.233l2.015-3.527A.16.16 0 0 0 15 4h-3.7a1 1 0 0 0-.914.594L7.539 11a2.205 2.205 0 0 1 2.112 2.681l-.93 4.184Z");
}
</style><g class="cuyn6tgcc"><path class="guxls2-6m"/><path class="nzsjaq23b"/></g>`,
		"fallback": "coolicons:zap-alt-bulk-round",
	});
}

export default Component;
