import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ccm16vc0c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ccm16vc0c"/>`,
		"fallback": "fmicon:folder-connection-bold",
	});
}

export default Component;
