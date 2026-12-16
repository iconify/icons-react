import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pat-5abko.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pat-5abko"/>`,
		"fallback": "pinhead:smiling-face-in-circle-outline",
	});
}

export default Component;
