import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pxq6yyjcl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pxq6yyjcl"/>`,
		"fallback": "kineticons:autocannon-logo-filled",
	});
}

export default Component;
