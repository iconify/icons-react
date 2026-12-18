import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gsu2qlybr.css';
import '../../css/x/x5gx5bc2l.css';
import '../../css/w/wloke3byy.css';
import '../../css/m/m922chb1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gsu2qlybr"/><path class="x5gx5bc2l"/><path class="wloke3byy"/><path class="m922chb1l"/><line x1="9.75" x2="9.75" y1="11.5" y2="15.5"/><line x1="7.75" x2="11.75" y1="13.5" y2="13.5"/></g>`,
		"fallback": "nodo:bandage-roll",
	});
}

export default Component;
