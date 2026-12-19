import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/ruqf9ej4u.css';
import '../../css/h/hcevgibjx.css';
import '../../css/w/w8vx2wqwn.css';
import '../../css/p/p8huqybec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ruqf9ej4u"/><path class="hcevgibjx"/></g><path class="w8vx2wqwn"/><path class="p8huqybec"/></g>`,
		"fallback": "fmicon:link-3-duotone",
	});
}

export default Component;
