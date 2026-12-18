import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jmwauu6af.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jmwauu6af"/>`,
		"fallback": "kubai-line:droplet",
	});
}

export default Component;
