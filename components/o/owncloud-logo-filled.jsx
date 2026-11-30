import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lo8x5g_nw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lo8x5g_nw"/>`,
		"fallback": "kineticons:owncloud-logo-filled",
	});
}

export default Component;
