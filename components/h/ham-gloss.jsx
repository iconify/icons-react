import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/u/uwis-w9ka.css';
import '../../css/t/tbhrm0isk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="uwis-w9ka wm-a"/><path class="tbhrm0isk wm-k"/></g>`,
		"fallback": "withicons:ham-gloss",
	});
}

export default Component;
