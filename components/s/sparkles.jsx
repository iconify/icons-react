import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yw3e1wbjy.css';
import '../../css/s/sz5g8ubuv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="yw3e1wbjy"/><path class="sz5g8ubuv"/></g>`,
		"fallback": "kubai-line:sparkles",
	});
}

export default Component;
