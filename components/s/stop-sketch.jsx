import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/c8hx79opt.css';
import '../../css/x/xzh1k16ew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="c8hx79opt wm-k"/><path class="wm-k xzh1k16ew"/></g>`,
		"fallback": "withicons:stop-sketch",
	});
}

export default Component;
