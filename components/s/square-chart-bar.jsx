import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zl2kmn-cg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zl2kmn-cg"/>`,
		"fallback": "qingicon:square-chart-bar",
	});
}

export default Component;
