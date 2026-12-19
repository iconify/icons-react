import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/i/i7lzvjmgq.css';
import '../../css/y/yg189sbfb.css';
import '../../css/n/njoarbbff.css';
import '../../css/g/g7faa2bnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="i7lzvjmgq"/></g><path class="yg189sbfb"/><path class="njoarbbff"/><path class="g7faa2bnd"/></g>`,
		"fallback": "fmicon:trend-down-duotone",
	});
}

export default Component;
