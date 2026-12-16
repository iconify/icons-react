import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ozx1eubee.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ozx1eubee"/>`,
		"fallback": "pinhead:sad-face-with-tear-in-circle",
	});
}

export default Component;
