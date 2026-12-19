import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i3qigib_v.css';
import '../../css/y/yg2n6xbpo.css';
import '../../css/i/id_7cyl2u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i3qigib_v"/><path class="yg2n6xbpo"/><path class="id_7cyl2u"/></g>`,
		"fallback": "fmicon:sidebar-left-outline",
	});
}

export default Component;
