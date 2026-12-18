import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtclsvuqa.css';
import '../../css/u/ug-kk985y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="15.5" y1="20" y2="8.5"/><path class="rtclsvuqa"/><path class="ug-kk985y"/></g>`,
		"fallback": "nodo:sewing-needle",
	});
}

export default Component;
