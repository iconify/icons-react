import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/d/drpt5br5z.css';
import '../../css/v/vqc76sb2w.css';
import '../../css/f/f4l_dll1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="drpt5br5z"/><path class="vqc76sb2w"/><path class="f4l_dll1q"/></g>`,
		"fallback": "fmicon:grid-6-outline",
	});
}

export default Component;
