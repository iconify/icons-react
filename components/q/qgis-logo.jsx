import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/ws54ebb4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ws54ebb4v"/>`,
		"fallback": "kineticons:qgis-logo",
	});
}

export default Component;
