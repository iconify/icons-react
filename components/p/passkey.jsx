import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/ltn0mxcqy.css';
import '../../css/x/x6j_4zsqb.css';
import '../../css/w/wutjzvb8z.css';
import '../../css/l/loyu8obtu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ltn0mxcqy"/><path class="x6j_4zsqb"/><circle class="wutjzvb8z"/><path class="loyu8obtu"/></g>`,
		"fallback": "nodo:passkey",
	});
}

export default Component;
