import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/omqvnebre.css';
import '../../css/j/j5ssl98ik.css';
import '../../css/y/y1_n5ybuz.css';
import '../../css/a/af6763buv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="omqvnebre"/><path class="j5ssl98ik"/><path class="y1_n5ybuz"/><path class="af6763buv"/></g>`,
		"fallback": "kubai-line:virus",
	});
}

export default Component;
