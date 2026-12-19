import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bobuljpvt.css';
import '../../css/k/k8iu5repv.css';
import '../../css/t/t-v1z2bsk.css';
import '../../css/e/e944hvj3p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bobuljpvt"/><path class="k8iu5repv"/><path class="t-v1z2bsk"/><path class="e944hvj3p"/></g>`,
		"fallback": "fmicon:like-dislike-outline",
	});
}

export default Component;
