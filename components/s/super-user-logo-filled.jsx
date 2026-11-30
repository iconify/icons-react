import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ncu6jlqqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ncu6jlqqs"/>`,
		"fallback": "kineticons:super-user-logo-filled",
	});
}

export default Component;
