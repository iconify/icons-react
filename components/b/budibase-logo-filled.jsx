import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p58x7st3i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p58x7st3i"/>`,
		"fallback": "kineticons:budibase-logo-filled",
	});
}

export default Component;
