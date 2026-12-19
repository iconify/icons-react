import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/f/fivh5q5pw.css';
import '../../css/b/blhbfu2kz.css';
import '../../css/m/mdtx_cbtm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ey-iqibqg"/><path class="fivh5q5pw"/><path class="blhbfu2kz"/><path class="mdtx_cbtm"/></g>`,
		"fallback": "fmicon:spotify",
	});
}

export default Component;
