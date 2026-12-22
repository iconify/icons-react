import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/eez5h0bai.css';
import '../../css/h/hyzzbccrk.css';
import '../../css/w/wngatjbnp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="eez5h0bai"/><path class="hyzzbccrk"/><path class="wngatjbnp"/></g>`,
		"fallback": "matita:message-square-reply",
	});
}

export default Component;
