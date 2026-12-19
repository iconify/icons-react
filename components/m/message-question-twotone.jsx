import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lzahrzbxa.css';
import '../../css/e/esfacik5x.css';
import '../../css/w/ww86cw0zg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lzahrzbxa"/><path class="esfacik5x"/><path class="ww86cw0zg"/></g>`,
		"fallback": "fmicon:message-question-twotone",
	});
}

export default Component;
