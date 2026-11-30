import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aeiafnh9m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aeiafnh9m"/>`,
		"fallback": "kineticons:helix-logo",
	});
}

export default Component;
