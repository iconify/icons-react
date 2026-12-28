import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gw-e0abnw.css';
import '../../css/e/ecq4vabtu.css';
import '../../css/r/ru6ug2bwu.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gw-e0abnw"/><path class="ecq4vabtu"/><path class="ru6ug2bwu"/>`,
		"fallback": "flag:xk-4x3",
	});
}

export default Component;
