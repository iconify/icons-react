import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dnedp4djh.css';
import '../../css/q/qdubnib1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dnedp4djh"/><line x1="14.25" x2="15" y1="11" y2="14"/><line x1="12.5" x2="7" y1="9.25" y2="9.25"/><path class="qdubnib1g"/></g>`,
		"fallback": "nodo:pressure-washer",
	});
}

export default Component;
