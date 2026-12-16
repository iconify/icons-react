import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lj-y0hbki.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lj-y0hbki"/>`,
		"fallback": "pinhead:calm-face-in-circle",
	});
}

export default Component;
