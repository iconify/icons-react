import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/n5irx7byo.css';
import '../../css/c/cqhnobo2k.css';
import '../../css/j/jnr04acqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="n5irx7byo"/><path class="cqhnobo2k"/><path class="jnr04acqi"/></g>`,
		"fallback": "matita:message-square-quote",
	});
}

export default Component;
