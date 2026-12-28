import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uav61m6av.css';
import '../../css/q/qexenccpi.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uav61m6av"/><path class="qexenccpi"/>`,
		"fallback": "flag:pk-4x3",
	});
}

export default Component;
