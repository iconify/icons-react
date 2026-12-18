import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p4abh5vnr.css';
import '../../css/i/irz3libwc.css';
import '../../css/a/a6weswbcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p4abh5vnr"/><path class="irz3libwc"/><path class="a6weswbcc"/></g>`,
		"fallback": "biskit:message-bubble-text",
	});
}

export default Component;
