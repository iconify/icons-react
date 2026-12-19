import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l_sah7tow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l_sah7tow"/>`,
		"fallback": "qingicon:square-image-arrow-right",
	});
}

export default Component;
