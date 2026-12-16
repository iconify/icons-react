import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yth8ydblm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yth8ydblm"/>`,
		"fallback": "meteor-icons:rust",
	});
}

export default Component;
