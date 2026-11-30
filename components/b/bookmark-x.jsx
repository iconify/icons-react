import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jhv6-abzt.css';
import '../../css/d/d748vr7rl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jhv6-abzt"/><path class="d748vr7rl"/></g>`,
		"fallback": "kubai-line:bookmark-x",
	});
}

export default Component;
