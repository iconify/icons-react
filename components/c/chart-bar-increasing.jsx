import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/a6_kgxb0s.css';
import '../../css/p/pf0sh9bzy.css';
import '../../css/e/e7hfl5tql.css';
import '../../css/z/zilvr2bbp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="a6_kgxb0s"/><path class="pf0sh9bzy"/><path class="e7hfl5tql"/><path class="zilvr2bbp"/></g>`,
		"fallback": "matita:chart-bar-increasing",
	});
}

export default Component;
