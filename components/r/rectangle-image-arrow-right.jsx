import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hx_sgibve.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hx_sgibve"/>`,
		"fallback": "qingicon:rectangle-image-arrow-right",
	});
}

export default Component;
