import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/e691xjbmm.css';
import '../../css/x/x-6p0kb9v.css';
import '../../css/p/pct_akb_m.css';
import '../../css/g/geoxjtspz.css';
import '../../css/i/ig9fnnb9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="e691xjbmm"/><path class="x-6p0kb9v"/></g><path class="pct_akb_m"/><path class="geoxjtspz"/><path class="ig9fnnb9q"/></g>`,
		"fallback": "fmicon:login-duotone",
	});
}

export default Component;
