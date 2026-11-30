import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wzju0hbbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wzju0hbbg"/>`,
		"fallback": "kineticons:semaphore-ci-logo-filled",
	});
}

export default Component;
