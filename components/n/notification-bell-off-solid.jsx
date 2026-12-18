import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rgr9d4bfg.css';
import '../../css/t/tapschbct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rgr9d4bfg"/><path class="tapschbct"/>`,
		"fallback": "pikaicons:notification-bell-off-solid",
	});
}

export default Component;
