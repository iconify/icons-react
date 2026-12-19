import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g-zm7bcuf.css';
import '../../css/n/nupm2lb7v.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/q/qech6ib3l.css';
import '../../css/h/h1nzvab6o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g-zm7bcuf"/><path class="nupm2lb7v"/></g><path class="g7faa2bnd"/><path class="qech6ib3l"/><path class="h1nzvab6o"/></g>`,
		"fallback": "fmicon:back-square-duotone",
	});
}

export default Component;
