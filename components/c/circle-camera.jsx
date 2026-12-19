import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/igv8lub7o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="igv8lub7o"/>`,
		"fallback": "qingicon:circle-camera",
	});
}

export default Component;
