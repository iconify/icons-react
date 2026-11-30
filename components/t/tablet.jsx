import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kph2e-b8a.css';
import '../../css/y/yd1g8yb2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kph2e-b8a"/><path class="yd1g8yb2d"/></g>`,
		"fallback": "kubai-line:tablet",
	});
}

export default Component;
