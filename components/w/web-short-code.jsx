import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/esb_gob2u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="esb_gob2u"/>`,
		"fallback": "qingicon:web-short-code",
	});
}

export default Component;
