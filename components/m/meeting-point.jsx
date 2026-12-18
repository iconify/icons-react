import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jsxpioihs.css';
import '../../css/i/i1t46rt8z.css';
import '../../css/f/fgv81s_fw.css';
import '../../css/k/k_rkqrbxv.css';
import '../../css/x/x9pg_ycce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jsxpioihs"/><circle class="i1t46rt8z"/><line x1="3" x2="8.5" y1="19" y2="19"/><path class="fgv81s_fw"/><line x1="21" x2="15.5" y1="19" y2="19"/><path class="k_rkqrbxv"/><circle class="x9pg_ycce"/></g>`,
		"fallback": "nodo:meeting-point",
	});
}

export default Component;
