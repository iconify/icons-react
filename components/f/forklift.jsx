import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/bht_y-b2i.css';
import '../../css/f/fwbvtmbbz.css';
import '../../css/x/xd3eh3u-a.css';
import '../../css/k/kjdzv8b3o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="bht_y-b2i wm-shadow"/><path class="fwbvtmbbz"/><path class="xd3eh3u-a"/><path class="kjdzv8b3o"/></g>`,
		"fallback": "withicons-retro:forklift",
	});
}

export default Component;
