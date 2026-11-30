import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p7f-d8eua.css';
import '../../css/z/zek-ufbop.css';
import '../../css/x/xjzq-vpwt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p7f-d8eua"/><path class="zek-ufbop"/><path class="xjzq-vpwt"/></g>`,
		"fallback": "kubai-line:joystick",
	});
}

export default Component;
