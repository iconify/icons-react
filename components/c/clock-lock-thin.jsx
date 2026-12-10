import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ezc3vbq_c.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ezc3vbq_c"/>`,
		"fallback": "pullo:clock-lock-thin",
	});
}

export default Component;
