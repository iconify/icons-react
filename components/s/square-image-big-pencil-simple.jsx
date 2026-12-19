import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ypvbbvb_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ypvbbvb_y"/>`,
		"fallback": "qingicon:square-image-big-pencil-simple",
	});
}

export default Component;
