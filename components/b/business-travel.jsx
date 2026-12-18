import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ea8uqabaz.css';
import '../../css/i/i7puphtoo.css';
import '../../css/d/d2mfbvbtf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ea8uqabaz"/><path class="i7puphtoo"/><line x1="2.75" x2="15.75" y1="15" y2="15"/><path class="d2mfbvbtf"/></g>`,
		"fallback": "nodo:business-travel",
	});
}

export default Component;
