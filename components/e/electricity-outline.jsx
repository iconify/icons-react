import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mfcxnsbov.css';
import '../../css/z/z_7u2rf5n.css';
import '../../css/m/mwzosk6kx.css';
import '../../css/s/ssnby0y4y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mfcxnsbov"/><path class="z_7u2rf5n"/><path class="mwzosk6kx"/><path class="ssnby0y4y"/></g>`,
		"fallback": "fmicon:electricity-outline",
	});
}

export default Component;
