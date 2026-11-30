import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ciu_9h7aj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ciu_9h7aj"/>`,
		"fallback": "kineticons:bulma-logo-filled",
	});
}

export default Component;
