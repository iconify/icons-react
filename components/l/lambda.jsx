import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y3hasjvxz.css';
import '../../css/x/x10f06bta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y3hasjvxz"/><path class="x10f06bta"/></g>`,
		"fallback": "kubai-line:lambda",
	});
}

export default Component;
