import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rlcosnb9l.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ixc-5lbic.css';
import '../../css/x/xhbmk6rss.css';
import '../../css/y/ya5ot1u1x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rlcosnb9l secondary"/><g class="dt0cm9dhy primary"><path class="ixc-5lbic"/><path class="xhbmk6rss"/><path class="ya5ot1u1x"/></g>`,
		"fallback": "iconaut:cloudflare-duo",
	});
}

export default Component;
