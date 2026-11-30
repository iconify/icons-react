import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ycw0caczp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ycw0caczp"/>`,
		"fallback": "kineticons:circle-small",
	});
}

export default Component;
