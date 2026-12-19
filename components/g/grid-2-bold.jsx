import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ax6_z4bov.css';
import '../../css/i/ils-ecbef.css';
import '../../css/t/tkrj--b-u.css';
import '../../css/w/wwg59sbjg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ax6_z4bov"/><path class="ils-ecbef"/><path class="tkrj--b-u"/><path class="wwg59sbjg"/></g>`,
		"fallback": "fmicon:grid-2-bold",
	});
}

export default Component;
