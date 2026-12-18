import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ymeyzablr.css';
import '../../css/d/dtd491ayc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ymeyzablr"/><path class="dtd491ayc"/></g>`,
		"fallback": "kubai-line:option",
	});
}

export default Component;
