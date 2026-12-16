import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/y/yu1w53bcf.css';
import '../../css/a/a49ea_hey.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wm-k yu1w53bcf"/><path class="a49ea_hey wm-a"/></g>`,
		"fallback": "withicons:tablet-smartphone-gloss",
	});
}

export default Component;
