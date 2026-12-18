import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iiqkhfbwa.css';
import '../../css/o/o6tr8k-sm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="iiqkhfbwa"/><line x1="14.5" x2="14.5" y1="12" y2="17"/><path class="o6tr8k-sm"/></g>`,
		"fallback": "nodo:coins",
	});
}

export default Component;
