import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q9ehcrb4a.css';
import '../../css/o/olau19snx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q9ehcrb4a"/><path class="olau19snx"/></g>`,
		"fallback": "biskit:clipboard-check",
	});
}

export default Component;
