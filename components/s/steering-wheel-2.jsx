import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/x/x4sgmbp2d.css';
import '../../css/k/ki22ud-lc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dlkt7j5jj"/><path class="x4sgmbp2d"/><path class="ki22ud-lc"/></g>`,
		"fallback": "kubai-line:steering-wheel-2",
	});
}

export default Component;
