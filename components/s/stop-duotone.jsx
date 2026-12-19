import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vd5yldbjy.css';
import '../../css/o/ox4pwpc1h.css';
import '../../css/x/xblepcbvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vd5yldbjy"/><path class="ox4pwpc1h"/></g><path class="xblepcbvn"/></g>`,
		"fallback": "fmicon:stop-duotone",
	});
}

export default Component;
