import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cmup8ub1v.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cmup8ub1v"/>`,
		"fallback": "pinhead:woozy-face-in-circle",
	});
}

export default Component;
