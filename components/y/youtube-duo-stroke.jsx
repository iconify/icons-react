import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yt-a__5wo.css';
import '../../css/v/v6oy_kb6c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yt-a__5wo"/><path class="v6oy_kb6c"/>`,
		"fallback": "pikaicons:youtube-duo-stroke",
	});
}

export default Component;
