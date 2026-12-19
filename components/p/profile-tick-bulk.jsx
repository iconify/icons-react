import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hv94wbb5d.css';
import '../../css/h/h5pg5pble.css';
import '../../css/s/sc_5pdb1u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hv94wbb5d"/><path class="h5pg5pble"/><path class="sc_5pdb1u"/></g>`,
		"fallback": "fmicon:profile-tick-bulk",
	});
}

export default Component;
