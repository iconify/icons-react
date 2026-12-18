import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a1ye5hbuw.css';
import '../../css/y/ytvt3c7bl.css';
import '../../css/s/s98opmbyr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a1ye5hbuw"/><path class="ytvt3c7bl"/><path class="s98opmbyr"/></g>`,
		"fallback": "kubai-line:plug",
	});
}

export default Component;
