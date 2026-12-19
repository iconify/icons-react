import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oz5wy6bop.css';
import '../../css/l/l99r8bc-f.css';
import '../../css/t/tsfsa9tsm.css';
import '../../css/y/y4_i-5-ia.css';
import '../../css/b/bqd1r3ert.css';
import '../../css/h/h1ullhbni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="oz5wy6bop"/><path class="l99r8bc-f"/><path class="tsfsa9tsm"/><path class="y4_i-5-ia"/><path class="bqd1r3ert"/><path class="h1ullhbni"/></g>`,
		"fallback": "fmicon:convert-card-bold",
	});
}

export default Component;
