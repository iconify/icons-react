import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mu-aqub_w.css';
import '../../css/y/yp63i0b8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mu-aqub_w"/><line x1="9" x2="15" y1="11.5" y2="11.5"/><line x1="3.5" x2="20.5" y1="19" y2="19"/><path class="yp63i0b8y"/></g>`,
		"fallback": "nodo:letter-spacing",
	});
}

export default Component;
