import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ae9hytb0m.css';
import '../../css/t/t64-2_htf.css';
import '../../css/f/fkwf-rrdn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ae9hytb0m"/><path class="t64-2_htf"/><path class="fkwf-rrdn"/></g>`,
		"fallback": "nodo:coin-crypto-lock",
	});
}

export default Component;
