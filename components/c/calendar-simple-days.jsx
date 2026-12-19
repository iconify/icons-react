import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v_5o1whkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v_5o1whkz"/>`,
		"fallback": "qingicon:calendar-simple-days",
	});
}

export default Component;
