import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/e/en_wt888p.css';
import '../../css/a/a9ej6m5ed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="en_wt888p"/><path class="a9ej6m5ed wm-s"/></g>`,
		"fallback": "withicons:package-search-solid",
	});
}

export default Component;
