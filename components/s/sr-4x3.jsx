import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y_l_9t6ww.css';
import '../../css/z/zdk-q7blc.css';
import '../../css/e/e7h8onbzy.css';
import '../../css/l/l_6g95bgy.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y_l_9t6ww"/><path class="zdk-q7blc"/><path class="e7h8onbzy"/><path class="l_6g95bgy"/>`,
		"fallback": "flag:sr-4x3",
	});
}

export default Component;
