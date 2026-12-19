import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/br_i0dbwb.css';
import '../../css/r/r0ol99b_o.css';
import '../../css/l/lrc_m8b-f.css';
import '../../css/a/aeer5x4ni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="br_i0dbwb"/><path class="r0ol99b_o"/><path class="lrc_m8b-f"/><path class="aeer5x4ni"/></g>`,
		"fallback": "fmicon:microscope-bold",
	});
}

export default Component;
