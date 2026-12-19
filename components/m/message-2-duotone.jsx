import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qd-wqoztb.css';
import '../../css/l/ljtrztbdy.css';
import '../../css/p/paiqlcboj.css';
import '../../css/o/owyoo7bbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qd-wqoztb"/><path class="ljtrztbdy"/></g><path class="paiqlcboj"/><path class="owyoo7bbj"/></g>`,
		"fallback": "fmicon:message-2-duotone",
	});
}

export default Component;
