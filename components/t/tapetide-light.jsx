import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d473f_9dh.css';
import '../../css/l/l30y2dwie.css';
import '../../css/m/m8k2b1bdv.css';
import '../../css/f/f3ge4ygly.css';

const viewBox = {"width":86,"height":86,"left":7,"top":7};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="d473f_9dh"/><path class="l30y2dwie"/><circle class="m8k2b1bdv"/><circle class="f3ge4ygly"/>`,
		"fallback": "thesvg-color:tapetide-light",
	});
}

export default Component;
