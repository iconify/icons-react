import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/k-xqto5bu.css';
import '../../css/z/zub80qbqn.css';
import '../../css/c/cjx68_poh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="k-xqto5bu"/><path class="zub80qbqn"/><path class="cjx68_poh"/></g>`,
		"fallback": "matita:layout-template",
	});
}

export default Component;
