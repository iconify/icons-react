import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t7-r9z9ov.css';
import '../../css/h/hq0ltsbgj.css';
import '../../css/y/ylww9rm1d.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t7-r9z9ov"/><path class="hq0ltsbgj"/><path class="ylww9rm1d"/>`,
		"fallback": "flag:th-4x3",
	});
}

export default Component;
