import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/gy9uc8bmc.css';
import '../../css/r/r9q0cdb2z.css';
import '../../css/e/e0u20ybde.css';
import '../../css/o/o3apw1tvu.css';
import '../../css/u/uphx3y96d.css';
import '../../css/m/mu_e0ce6s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="gy9uc8bmc"/><path class="r9q0cdb2z"/><path class="e0u20ybde"/></g><path class="o3apw1tvu"/><path class="uphx3y96d"/><path class="mu_e0ce6s"/></g>`,
		"fallback": "fmicon:solana-sol-duotone",
	});
}

export default Component;
