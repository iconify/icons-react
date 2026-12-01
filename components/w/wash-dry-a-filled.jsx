import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wb3e17b8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wb3e17b8u"/>`,
		"fallback": "tabler:wash-dry-a-filled",
	});
}

export default Component;
