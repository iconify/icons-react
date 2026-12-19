import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mdyj8gb2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mdyj8gb2d"/>`,
		"fallback": "qingicon:uikit-link",
	});
}

export default Component;
