import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bco5_cb3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bco5_cb3u"/>`,
		"fallback": "qingicon:message-square-ai-2",
	});
}

export default Component;
