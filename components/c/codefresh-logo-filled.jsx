import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dc5_d1bue.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dc5_d1bue"/>`,
		"fallback": "kineticons:codefresh-logo-filled",
	});
}

export default Component;
