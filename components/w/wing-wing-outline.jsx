import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g3fw41zos.css';
import '../../css/p/p1cuxvbvu.css';
import '../../css/l/lzsez1bvp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g3fw41zos"/><path class="p1cuxvbvu"/><path class="lzsez1bvp"/></g>`,
		"fallback": "fmicon:wing-wing-outline",
	});
}

export default Component;
