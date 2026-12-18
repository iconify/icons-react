import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ecgfme1ir.css';
import '../../css/q/q4kakhtyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ecgfme1ir"/><path class="q4kakhtyq"/></g>`,
		"fallback": "biskit:wallet-3",
	});
}

export default Component;
