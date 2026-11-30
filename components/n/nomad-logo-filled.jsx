import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mctt78h9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mctt78h9v"/>`,
		"fallback": "kineticons:nomad-logo-filled",
	});
}

export default Component;
