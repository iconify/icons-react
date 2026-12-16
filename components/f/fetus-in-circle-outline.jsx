import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z1_dap4sr.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z1_dap4sr"/>`,
		"fallback": "pinhead:fetus-in-circle-outline",
	});
}

export default Component;
