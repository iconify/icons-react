import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jt4omzmtj.css';
import '../../css/q/q8at9ublj.css';
import '../../css/m/muj6r6b8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jt4omzmtj"/><path class="q8at9ublj"/><path class="muj6r6b8x"/></g>`,
		"fallback": "kubai-line:shopping-bag-check",
	});
}

export default Component;
