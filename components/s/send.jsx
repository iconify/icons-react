import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kxz29zlmu.css';
import '../../css/u/uunkzsbbf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kxz29zlmu"/><path class="uunkzsbbf"/></g>`,
		"fallback": "kubai-line:send",
	});
}

export default Component;
