import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/ydhbmbcgi.css';
import '../../css/y/y20wihifn.css';
import '../../css/f/fa1sz65eg.css';
import '../../css/d/d1lrkmlqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ydhbmbcgi"/><path class="y20wihifn"/></g><path class="fa1sz65eg"/><path class="d1lrkmlqi"/></g>`,
		"fallback": "fmicon:send-duotone",
	});
}

export default Component;
