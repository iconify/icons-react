import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/blzr8yz0k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="blzr8yz0k"/>`,
		"fallback": "qingicon:folder-pencil-corner",
	});
}

export default Component;
