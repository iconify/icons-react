import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g_y2k6dix.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g_y2k6dix"/>`,
		"fallback": "devicon-plain:kdenlive",
	});
}

export default Component;
