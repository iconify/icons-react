import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/th1cvgb9x.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="th1cvgb9x"/>`,
		"fallback": "pullo:clock-warning-thin",
	});
}

export default Component;
