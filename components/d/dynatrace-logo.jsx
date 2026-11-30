import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xub8yobmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xub8yobmy"/>`,
		"fallback": "kineticons:dynatrace-logo",
	});
}

export default Component;
