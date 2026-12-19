import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vlqrekh-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vlqrekh-c"/>`,
		"fallback": "qingicon:calendar-pencil-corner",
	});
}

export default Component;
