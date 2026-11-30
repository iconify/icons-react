import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lb3viurau.css';
import '../../css/s/sjjgbac0x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lb3viurau"/><path class="sjjgbac0x"/></g>`,
		"fallback": "kubai-line:parentheses",
	});
}

export default Component;
