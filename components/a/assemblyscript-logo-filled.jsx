import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m3d8f17qo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m3d8f17qo"/>`,
		"fallback": "kineticons:assemblyscript-logo-filled",
	});
}

export default Component;
