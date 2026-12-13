import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zk-c8sb6m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zk-c8sb6m"/>`,
		"fallback": "cbi:tapo-logo",
	});
}

export default Component;
