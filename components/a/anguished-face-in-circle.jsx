import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uuo68fbbm.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uuo68fbbm"/>`,
		"fallback": "pinhead:anguished-face-in-circle",
	});
}

export default Component;
