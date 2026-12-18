import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wyxif1wdo.css';
import '../../css/l/ltylei41x.css';
import '../../css/s/sv4x0-m8l.css';
import '../../css/t/t-007b-3c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wyxif1wdo"/><path class="ltylei41x"/><path class="sv4x0-m8l"/><path class="t-007b-3c"/></g>`,
		"fallback": "biskit:receipt-search",
	});
}

export default Component;
