import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc3euxb-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bc3euxb-y"/>`,
		"fallback": "kineticons:awesome-lists-logo-filled",
	});
}

export default Component;
