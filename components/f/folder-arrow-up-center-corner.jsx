import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b1pxoxbbx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b1pxoxbbx"/>`,
		"fallback": "qingicon:folder-arrow-up-center-corner",
	});
}

export default Component;
