import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cfu3eimvj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cfu3eimvj"/>`,
		"fallback": "tabler:gender-agender-filled",
	});
}

export default Component;
