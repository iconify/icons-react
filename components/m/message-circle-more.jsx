import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/swo91fl4f.css';
import '../../css/n/ngrl-tbwd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="swo91fl4f"/><path class="ngrl-tbwd"/></g>`,
		"fallback": "matita:message-circle-more",
	});
}

export default Component;
