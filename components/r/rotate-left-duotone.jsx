import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/c221-se9n.css';
import '../../css/h/hj2voykla.css';
import '../../css/x/xcuafi3hq.css';
import '../../css/j/juukneite.css';
import '../../css/a/af1o7lbdu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="c221-se9n"/><path class="hj2voykla"/></g><path class="xcuafi3hq"/><path class="juukneite"/><path class="af1o7lbdu"/></g>`,
		"fallback": "fmicon:rotate-left-duotone",
	});
}

export default Component;
