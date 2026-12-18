import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e7vdw55sl.css';
import '../../css/d/ddmak5yva.css';
import '../../css/d/dx2icrbjj.css';
import '../../css/r/ry-5n3ejx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e7vdw55sl"/><path class="ddmak5yva"/><path class="dx2icrbjj"/><path class="ry-5n3ejx"/></g>`,
		"fallback": "biskit:receipt-list",
	});
}

export default Component;
