import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wqe9s_ntf.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wqe9s_ntf"/>`,
		"fallback": "pinhead:pixel-unicycle",
	});
}

export default Component;
