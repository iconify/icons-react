import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/lhnivjbcf.css';
import '../../css/o/ozdpus0sz.css';
import '../../css/o/okhbqbbzt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="lhnivjbcf"/><path class="ozdpus0sz"/><path class="okhbqbbzt"/></g>`,
		"fallback": "matita:warehouse",
	});
}

export default Component;
