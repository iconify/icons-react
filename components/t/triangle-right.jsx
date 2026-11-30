import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ypptc5b5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ypptc5b5v"/>`,
		"fallback": "kineticons:triangle-right",
	});
}

export default Component;
