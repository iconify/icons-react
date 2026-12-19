import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vz3t3ybuh.css';
import '../../css/m/mkt34odrg.css';
import '../../css/g/g511ud8vr.css';
import '../../css/n/njpl83b6f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vz3t3ybuh"/><path class="mkt34odrg"/></g><path class="g511ud8vr"/><path class="njpl83b6f"/></g>`,
		"fallback": "fmicon:note-school-learning-duotone",
	});
}

export default Component;
