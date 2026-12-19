import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/spn08j86h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="spn08j86h"/>`,
		"fallback": "qingicon:circle-image-arrow-down",
	});
}

export default Component;
