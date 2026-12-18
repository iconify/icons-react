import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b45685p1d.css';
import '../../css/v/v-ism6bsv.css';
import '../../css/y/yhcdqpbuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="b45685p1d"/><circle class="v-ism6bsv"/><line x1="12" x2="12" y1="13.25" y2="21"/><line x1="9" x2="15" y1="21" y2="21"/><circle class="yhcdqpbuu"/></g>`,
		"fallback": "nodo:speed-camera",
	});
}

export default Component;
