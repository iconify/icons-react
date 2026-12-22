import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xpua55bmm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xpua55bmm"/>`,
		"fallback": "tabler:loader-slow",
	});
}

export default Component;
