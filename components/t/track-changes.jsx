import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/km10ztgen.css';
import '../../css/k/kg23zcb7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="km10ztgen"/><path class="kg23zcb7x"/><line x1="9.25" x2="11.25" y1="12.75" y2="14.75"/></g>`,
		"fallback": "nodo:track-changes",
	});
}

export default Component;
