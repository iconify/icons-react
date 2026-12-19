import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/ml2x_l_sq.css';
import '../../css/s/spfdp-9_r.css';
import '../../css/u/uk4musfez.css';
import '../../css/z/z77vgo50z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ml2x_l_sq"/><path class="spfdp-9_r"/></g><path class="uk4musfez"/><path class="z77vgo50z"/></g>`,
		"fallback": "fmicon:safe-home-duotone",
	});
}

export default Component;
