import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vxhrbns7t.css';

const viewBox = {"width":1543.929,"height":409.818};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vxhrbns7t"/>`,
		"fallback": "thesvg-color:vogue",
	});
}

export default Component;
