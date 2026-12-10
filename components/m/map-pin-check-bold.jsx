import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zf7hauz3d.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zf7hauz3d"/>`,
		"fallback": "pullo:map-pin-check-bold",
	});
}

export default Component;
