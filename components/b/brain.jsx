import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rjp2nubnq.css';
import '../../css/f/f6mgn-b9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rjp2nubnq"/><path class="f6mgn-b9n"/></g>`,
		"fallback": "kubai-line:brain",
	});
}

export default Component;
