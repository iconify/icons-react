import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gz7g5nbbs.css';
import '../../css/g/g00xk7bki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gz7g5nbbs"/><path class="g00xk7bki"/></g>`,
		"fallback": "fmicon:shapes-outline",
	});
}

export default Component;
