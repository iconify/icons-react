import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xgdu-ro3o.css';
import '../../css/g/g8t-r9bja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xgdu-ro3o"/><path class="g8t-r9bja"/></g>`,
		"fallback": "nodo:section",
	});
}

export default Component;
