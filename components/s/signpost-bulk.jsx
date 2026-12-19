import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jj3ltbbfk.css';
import '../../css/j/j-ubu5xen.css';
import '../../css/r/rvs61c2cp.css';
import '../../css/z/zeoih0b-i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jj3ltbbfk"/><path class="j-ubu5xen"/><path class="rvs61c2cp"/><path class="zeoih0b-i"/></g>`,
		"fallback": "fmicon:signpost-bulk",
	});
}

export default Component;
