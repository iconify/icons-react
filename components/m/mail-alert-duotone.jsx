import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dygg35yxe.css';
import '../../css/l/lluzddczp.css';
import '../../css/r/rhstsgbkl.css';
import '../../css/g/gth98fb_g.css';
import '../../css/p/pcskw214t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dygg35yxe"/><path class="lluzddczp"/><path class="rhstsgbkl"/><path class="gth98fb_g"/><path class="pcskw214t"/></g>`,
		"fallback": "kineticons:mail-alert-duotone",
	});
}

export default Component;
