import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aj7un5bqe.css';
import '../../css/g/g1p5fqbbw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="aj7un5bqe"/><path class="g1p5fqbbw"/></g>`,
		"fallback": "fmicon:shop-remove-bold",
	});
}

export default Component;
