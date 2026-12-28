import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y3ebahe-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y3ebahe-b"/>`,
		"fallback": "vadivam:grid-3x3-off",
	});
}

export default Component;
