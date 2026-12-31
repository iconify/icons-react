import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e96yg2b6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e96yg2b6r"/>`,
		"fallback": "cbi:qbittorrent",
	});
}

export default Component;
