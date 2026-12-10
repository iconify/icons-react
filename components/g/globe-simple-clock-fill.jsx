import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/afh4y8qpn.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="afh4y8qpn"/>`,
		"fallback": "pullo:globe-simple-clock-fill",
	});
}

export default Component;
