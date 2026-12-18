import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wyf158bmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wyf158bmi"/>`,
		"fallback": "kubai-line:star",
	});
}

export default Component;
