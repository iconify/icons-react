import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/p1ayp0dht.css';
import '../../css/y/y0oq6pwrx.css';
import '../../css/i/iy4owebds.css';
import '../../css/h/hpar_0bwz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="p1ayp0dht"/><path class="y0oq6pwrx"/></g><path class="iy4owebds"/><path class="hpar_0bwz"/></g>`,
		"fallback": "fmicon:grammerly-duotone",
	});
}

export default Component;
