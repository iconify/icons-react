import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/et1xnk89f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="et1xnk89f"/>`,
		"fallback": "kineticons:deno-logo",
	});
}

export default Component;
