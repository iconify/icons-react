import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/u/ufri0obbx.css';
import '../../css/x/xqn_gib7o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="ufri0obbx wm-k"/><path class="wm-a xqn_gib7o"/></g>`,
		"fallback": "withicons:hot-dog-solid",
	});
}

export default Component;
