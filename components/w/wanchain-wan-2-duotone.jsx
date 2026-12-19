import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g-nm15bdk.css';
import '../../css/r/riowbwb6y.css';
import '../../css/e/exdt154-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g-nm15bdk"/><path class="riowbwb6y"/></g><path class="exdt154-x"/></g>`,
		"fallback": "fmicon:wanchain-wan-2-duotone",
	});
}

export default Component;
