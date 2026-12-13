import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dam1o9_5e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dam1o9_5e"/>`,
		"fallback": "iconaut:moonset-solid",
	});
}

export default Component;
