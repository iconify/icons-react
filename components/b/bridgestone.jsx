import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/avdwfhb8q.css';
import '../../css/e/e9-7-vh7y.css';

const viewBox = {"width":1000,"height":123.376};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="avdwfhb8q"/><path class="e9-7-vh7y st1"/>`,
		"fallback": "thesvg-color:bridgestone",
	});
}

export default Component;
