import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o971v_bcf.css';
import '../../css/x/xcqpoz7xg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o971v_bcf"/><path class="xcqpoz7xg"/></g>`,
		"fallback": "fmicon:transaction-minus-bulk",
	});
}

export default Component;
