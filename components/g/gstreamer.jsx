import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ine5ij58y.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ine5ij58y"/>`,
		"fallback": "devicon-plain:gstreamer",
	});
}

export default Component;
