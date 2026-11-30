import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zeq4flruk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zeq4flruk"/>`,
		"fallback": "kineticons:github-logo-filled",
	});
}

export default Component;
