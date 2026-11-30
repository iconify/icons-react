import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/ji48sd5bc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ji48sd5bc"/>`,
		"fallback": "kineticons:gtk-logo-filled",
	});
}

export default Component;
