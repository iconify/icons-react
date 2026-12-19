import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yzsojul9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yzsojul9u"/>`,
		"fallback": "qingicon:border-radius-bottom-left",
	});
}

export default Component;
