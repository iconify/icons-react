import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ilo800gct.css';
import '../../css/u/uh-p4sb4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ilo800gct"/><path class="uh-p4sb4z"/>`,
		"fallback": "pikaicons:sidebar-menu-duo-stroke",
	});
}

export default Component;
