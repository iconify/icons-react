import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pvvggdcdc.css';
import '../../css/y/ymbmrydrl.css';
import '../../css/a/angmm31nt.css';
import '../../css/z/zu4r6fpjp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pvvggdcdc"/><path class="ymbmrydrl"/><path class="angmm31nt"/><path class="zu4r6fpjp"/></g>`,
		"fallback": "fmicon:google-play-bold",
	});
}

export default Component;
