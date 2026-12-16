import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/g/gt-4j6bzw.css';
import '../../css/o/o38tc9ulk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="gt-4j6bzw"/><path class="o38tc9ulk wm-s"/></g>`,
		"fallback": "withicons:banknote-arrow-up-solid",
	});
}

export default Component;
