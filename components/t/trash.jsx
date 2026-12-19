import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t1vuzvvzl.css';
import '../../css/e/e-v0pzb3q.css';
import '../../css/j/j4atpcusb.css';
import '../../css/q/qav0zfb7l.css';
import '../../css/a/au356acpk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t1vuzvvzl"/><path class="e-v0pzb3q"/><path class="j4atpcusb"/><path class="qav0zfb7l"/><path class="au356acpk"/></g>`,
		"fallback": "fmicon:trash",
	});
}

export default Component;
