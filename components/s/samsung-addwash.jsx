import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bl76-ybff.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bl76-ybff"/>`,
		"fallback": "cbi:samsung-addwash",
	});
}

export default Component;
