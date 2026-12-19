import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jct5twy-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jct5twy-j"/>`,
		"fallback": "qingicon:thermometer",
	});
}

export default Component;
