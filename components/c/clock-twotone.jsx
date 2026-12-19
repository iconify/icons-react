import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxe0lybzl.css';
import '../../css/n/nrbydnbvg.css';
import '../../css/j/jd9_lwagk.css';
import '../../css/o/ox1hglbss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pxe0lybzl"/><path class="nrbydnbvg"/><path class="jd9_lwagk"/><path class="ox1hglbss"/></g>`,
		"fallback": "fmicon:clock-twotone",
	});
}

export default Component;
