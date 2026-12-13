import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ur6zr2z3c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ur6zr2z3c"/>`,
		"fallback": "iconaut:grok-build-solid",
	});
}

export default Component;
