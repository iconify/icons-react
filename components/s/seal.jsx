import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gyiy1ccpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gyiy1ccpx"/>`,
		"fallback": "qingicon:seal",
	});
}

export default Component;
