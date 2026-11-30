import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qbl4itsdz.css';
import '../../css/j/jwdzs0_er.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qbl4itsdz"/><path class="jwdzs0_er"/></g>`,
		"fallback": "codex:mail-open",
	});
}

export default Component;
