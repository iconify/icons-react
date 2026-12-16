import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/ql36ikc2s.css';
import '../../css/a/a-5yrxboi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ql36ikc2s"/><path class="a-5yrxboi"/></g>`,
		"fallback": "lucide:duck",
	});
}

export default Component;
