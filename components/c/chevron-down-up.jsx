import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ie89byepj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ie89byepj"/>`,
		"fallback": "qingicon:chevron-down-up",
	});
}

export default Component;
