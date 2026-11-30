import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m3-n67b7p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m3-n67b7p"/>`,
		"fallback": "kineticons:elm-logo",
	});
}

export default Component;
