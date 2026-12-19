import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gvtr06ure.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gvtr06ure"/>`,
		"fallback": "qingicon:folder-arrow-up",
	});
}

export default Component;
