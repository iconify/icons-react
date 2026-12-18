import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n_9d4x15k.css';
import '../../css/t/t2nj5c6ne.css';
import '../../css/t/t17jiz1vr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="n_9d4x15k"/><path class="t2nj5c6ne"/><path class="t17jiz1vr"/></g>`,
		"fallback": "kubai-line:eye-drops",
	});
}

export default Component;
