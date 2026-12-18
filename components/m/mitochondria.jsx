import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z4bbfjxzu.css';
import '../../css/c/c2ci5bq1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z4bbfjxzu"/><path class="c2ci5bq1b"/></g>`,
		"fallback": "nodo:mitochondria",
	});
}

export default Component;
