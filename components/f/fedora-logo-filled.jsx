import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vooe4-s0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vooe4-s0y"/>`,
		"fallback": "kineticons:fedora-logo-filled",
	});
}

export default Component;
