import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x05_cim6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x05_cim6h"/>`,
		"fallback": "kineticons:inertia-logo-filled",
	});
}

export default Component;
