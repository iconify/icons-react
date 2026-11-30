import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tpb9yx2vx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tpb9yx2vx"/>`,
		"fallback": "kineticons:leaflet-logo",
	});
}

export default Component;
