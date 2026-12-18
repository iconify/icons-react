import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/udhof-71g.css';
import '../../css/a/as1r6pv2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="udhof-71g"/><path class="as1r6pv2f"/></g>`,
		"fallback": "biskit:ticket-sale",
	});
}

export default Component;
