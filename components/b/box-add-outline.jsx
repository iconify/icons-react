import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fhgmncblg.css';
import '../../css/m/mfax5gy-e.css';
import '../../css/j/jib_zubvr.css';
import '../../css/x/x3d8p9fpz.css';
import '../../css/g/gq3-2nb4o.css';
import '../../css/s/sytrf0p5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fhgmncblg"/><path class="mfax5gy-e"/><path class="jib_zubvr"/><path class="x3d8p9fpz"/><path class="gq3-2nb4o"/><path class="sytrf0p5b"/></g>`,
		"fallback": "fmicon:box-add-outline",
	});
}

export default Component;
