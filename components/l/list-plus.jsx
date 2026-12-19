import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w6i3o89ee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w6i3o89ee"/>`,
		"fallback": "qingicon:list-plus",
	});
}

export default Component;
