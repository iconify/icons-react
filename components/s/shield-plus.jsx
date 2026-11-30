import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ymjxwdbyw.css';
import '../../css/w/wg08ozbqe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ymjxwdbyw"/><path class="wg08ozbqe"/></g>`,
		"fallback": "kubai-line:shield-plus",
	});
}

export default Component;
