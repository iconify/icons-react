import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a83l7ubbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a83l7ubbz"/>`,
		"fallback": "qingicon:repeat-off",
	});
}

export default Component;
