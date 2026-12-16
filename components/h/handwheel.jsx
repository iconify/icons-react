import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p54v12bco.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p54v12bco"/>`,
		"fallback": "pinhead:handwheel",
	});
}

export default Component;
