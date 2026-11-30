import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pnm6pzr6x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pnm6pzr6x"/>`,
		"fallback": "kineticons:statamic-logo",
	});
}

export default Component;
