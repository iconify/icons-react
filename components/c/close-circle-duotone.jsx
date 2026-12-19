import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/a/ax2n85nem.css';
import '../../css/f/fu6clbexy.css';
import '../../css/t/t4lbjob6z.css';
import '../../css/d/del3bdccj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="ax2n85nem"/></g><path class="fu6clbexy"/><path class="t4lbjob6z"/><path class="del3bdccj"/></g>`,
		"fallback": "fmicon:close-circle-duotone",
	});
}

export default Component;
