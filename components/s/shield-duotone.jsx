import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vswnzj-xc.css';
import '../../css/n/n8tefxu5x.css';
import '../../css/e/enw40ubwr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vswnzj-xc"/><path class="n8tefxu5x"/></g><path class="enw40ubwr"/></g>`,
		"fallback": "fmicon:shield-duotone",
	});
}

export default Component;
