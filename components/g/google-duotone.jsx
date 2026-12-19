import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qy4lucbeq.css';
import '../../css/l/lbhn075ou.css';
import '../../css/y/y0h6ombdt.css';
import '../../css/m/m27icml-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qy4lucbeq"/><path class="lbhn075ou"/><path class="y0h6ombdt"/></g><path class="m27icml-b"/></g>`,
		"fallback": "fmicon:google-duotone",
	});
}

export default Component;
