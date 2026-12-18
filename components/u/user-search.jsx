import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/o/oht7u1b-k.css';
import '../../css/f/fzuv27bdb.css';
import '../../css/a/ar0qz4b6q.css';
import '../../css/w/w117vcc-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="oht7u1b-k"/><path class="fzuv27bdb"/><path class="ar0qz4b6q"/><path class="w117vcc-j"/></g>`,
		"fallback": "biskit:user-search",
	});
}

export default Component;
