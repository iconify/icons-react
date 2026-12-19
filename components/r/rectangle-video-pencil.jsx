import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f9uo2igoa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f9uo2igoa"/>`,
		"fallback": "qingicon:rectangle-video-pencil",
	});
}

export default Component;
