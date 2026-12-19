import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z15eqwb2b.css';
import '../../css/m/m5b1pvzzl.css';
import '../../css/j/jbxlrgbvx.css';
import '../../css/g/gesvnwbjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z15eqwb2b"/><path class="m5b1pvzzl"/><path class="jbxlrgbvx"/><path class="gesvnwbjk"/></g>`,
		"fallback": "fmicon:element-plus-bold",
	});
}

export default Component;
