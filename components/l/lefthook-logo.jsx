import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/myri3xb6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="myri3xb6n"/>`,
		"fallback": "kineticons:lefthook-logo",
	});
}

export default Component;
