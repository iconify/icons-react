import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cju5a2b5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cju5a2b5r"/>`,
		"fallback": "kineticons:json-web-tokens-logo",
	});
}

export default Component;
