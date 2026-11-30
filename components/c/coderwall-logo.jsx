import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yxfdhqb9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yxfdhqb9t"/>`,
		"fallback": "kineticons:coderwall-logo",
	});
}

export default Component;
