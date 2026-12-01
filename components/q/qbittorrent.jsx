import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bj4uw3k2v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bj4uw3k2v"/>`,
		"fallback": "cbi:qbittorrent",
	});
}

export default Component;
