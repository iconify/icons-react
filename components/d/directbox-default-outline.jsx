import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qk74oyv-z.css';
import '../../css/q/qqqigybuo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qk74oyv-z"/><path class="qqqigybuo"/></g>`,
		"fallback": "fmicon:directbox-default-outline",
	});
}

export default Component;
