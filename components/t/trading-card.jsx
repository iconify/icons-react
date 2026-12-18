import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qvosu0b2k.css';
import '../../css/m/modtcnmtt.css';
import '../../css/l/ljxnb9taz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qvosu0b2k"/><rect class="modtcnmtt"/><path class="ljxnb9taz"/><line x1="8" x2="16" y1="15.75" y2="15.75"/><line x1="8" x2="13" y1="18.5" y2="18.5"/></g>`,
		"fallback": "nodo:trading-card",
	});
}

export default Component;
