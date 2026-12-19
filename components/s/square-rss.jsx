import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h_yt0ignq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h_yt0ignq"/>`,
		"fallback": "qingicon:square-rss",
	});
}

export default Component;
