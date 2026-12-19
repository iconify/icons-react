import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fz88a4mbe.css';
import '../../css/d/dgm4d22-d.css';
import '../../css/f/f2j0e0b6s.css';
import '../../css/w/w5xjfb_jn.css';
import '../../css/j/juxcoub4b.css';
import '../../css/x/xef9rob9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fz88a4mbe"/><path class="dgm4d22-d"/><path class="f2j0e0b6s"/></g><path class="w5xjfb_jn"/><path class="juxcoub4b"/><path class="xef9rob9b"/></g>`,
		"fallback": "fmicon:mobile-duotone",
	});
}

export default Component;
