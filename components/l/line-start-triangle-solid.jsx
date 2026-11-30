import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z3hrvul-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z3hrvul-s"/>`,
		"fallback": "iconaut:line-start-triangle-solid",
	});
}

export default Component;
