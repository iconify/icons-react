import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zyx5yn8mu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zyx5yn8mu"/>`,
		"fallback": "qingicon:square-video-pencil",
	});
}

export default Component;
