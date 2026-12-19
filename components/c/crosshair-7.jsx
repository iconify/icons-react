import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cgm0ums7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cgm0ums7b"/>`,
		"fallback": "qingicon:crosshair-7",
	});
}

export default Component;
