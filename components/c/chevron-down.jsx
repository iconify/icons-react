import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oyw0rj3ba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oyw0rj3ba"/>`,
		"fallback": "kubai-line:chevron-down",
	});
}

export default Component;
