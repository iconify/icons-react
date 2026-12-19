import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/y/yd91adbyu.css';
import '../../css/y/y7pyl6bxk.css';
import '../../css/j/j0lk69b8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="yd91adbyu"/></g><path class="y7pyl6bxk"/><path class="j0lk69b8z"/></g>`,
		"fallback": "fmicon:discover-location-duotone",
	});
}

export default Component;
