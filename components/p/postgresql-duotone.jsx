import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/inl4cn0hq.css';
import '../../css/z/zno-0ybca.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="inl4cn0hq secondary"/><path class="primary zno-0ybca"/></g>`,
		"fallback": "iconaut:postgresql-duotone",
	});
}

export default Component;
