import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/z17nxql6g.css';
import '../../css/q/qmiiu9t3e.css';
import '../../css/m/mwihb58bj.css';
import '../../css/z/zyl0ymbcm.css';
import '../../css/v/v-ro71b9k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="z17nxql6g"/><path class="qmiiu9t3e"/></g><path class="mwihb58bj"/><path class="zyl0ymbcm"/><path class="v-ro71b9k"/></g>`,
		"fallback": "fmicon:ticket-expired-duotone",
	});
}

export default Component;
