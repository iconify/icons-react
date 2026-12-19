import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a_zh5b6rb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a_zh5b6rb"/>`,
		"fallback": "siunta:delivery-24h",
	});
}

export default Component;
