import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zs9ydhbuv.css';
import '../../css/z/zgz4lhbev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zs9ydhbuv"/><path class="zgz4lhbev"/></g>`,
		"fallback": "vadivam:square-arrow-left-enter",
	});
}

export default Component;
