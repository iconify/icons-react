import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l8glvbb9n.css';
import '../../css/q/qg7lz38wy.css';
import '../../css/x/xzhh74tid.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l8glvbb9n wm-k"/><path class="qg7lz38wy wm-k"/><path class="wm-k xzhh74tid"/>`,
		"fallback": "withicons-bauhaus:worm",
	});
}

export default Component;
