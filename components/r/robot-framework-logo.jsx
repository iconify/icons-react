import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nm-4j4v3j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nm-4j4v3j"/>`,
		"fallback": "kineticons:robot-framework-logo",
	});
}

export default Component;
