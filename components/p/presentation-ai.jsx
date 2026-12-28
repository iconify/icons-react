import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/av2bacl8e.css';
import '../../css/b/bx0lr3fyl.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="av2bacl8e"/><path class="bx0lr3fyl"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:presentation-ai",
	});
}

export default Component;
