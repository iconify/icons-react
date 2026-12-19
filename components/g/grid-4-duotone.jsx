import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kpr7t703g.css';
import '../../css/c/chm_0_mrt.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/q/qdn37bcam.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kpr7t703g"/><path class="chm_0_mrt"/></g><path class="g7faa2bnd"/><path class="qdn37bcam"/></g>`,
		"fallback": "fmicon:grid-4-duotone",
	});
}

export default Component;
