import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/ij3mhdcrd.css';
import '../../css/m/mmlo3h4vd.css';
import '../../css/g/gxhlpnb4p.css';
import '../../css/y/yxq6_9qwy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ij3mhdcrd"/><path class="mmlo3h4vd"/></g><path class="gxhlpnb4p"/><path class="yxq6_9qwy"/></g>`,
		"fallback": "fmicon:forbidden-duotone",
	});
}

export default Component;
