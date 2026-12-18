import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v0n5uzb9l.css';
import '../../css/y/yb4alwbwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="v0n5uzb9l"/><path class="yb4alwbwq"/></g>`,
		"fallback": "kubai-line:hair-dryer",
	});
}

export default Component;
