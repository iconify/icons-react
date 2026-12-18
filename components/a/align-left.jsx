import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k26e5j8dd.css';
import '../../css/q/qbzc3ibqw.css';
import '../../css/r/rfevfwipx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k26e5j8dd"/><path class="qbzc3ibqw"/><path class="rfevfwipx"/></g>`,
		"fallback": "biskit:align-left",
	});
}

export default Component;
