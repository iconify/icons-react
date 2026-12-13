import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bg5oj4n1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bg5oj4n1g"/>`,
		"fallback": "cbi:chromecast",
	});
}

export default Component;
