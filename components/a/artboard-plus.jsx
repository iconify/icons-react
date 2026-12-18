import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ohlbuubyj.css';
import '../../css/t/tdhp01b0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="7.5" x2="7.5" y1="3" y2="21"/><path class="ohlbuubyj"/><line x1="3" x2="21" y1="7.5" y2="7.5"/><path class="tdhp01b0h"/></g>`,
		"fallback": "nodo:artboard-plus",
	});
}

export default Component;
