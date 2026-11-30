import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xczco1bpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xczco1bpy"/>`,
		"fallback": "kineticons:mqtt-logo",
	});
}

export default Component;
