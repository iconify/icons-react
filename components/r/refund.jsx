import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/ms4z5u5ra.css';
import '../../css/a/ag0b4wbvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ms4z5u5ra"/><path class="ag0b4wbvq"/><line x1="12" x2="12" y1="7" y2="8.5"/><line x1="12" x2="12" y1="15.5" y2="17"/></g>`,
		"fallback": "nodo:refund",
	});
}

export default Component;
