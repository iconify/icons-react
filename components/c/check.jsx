import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_3p3v29z.css';
import '../../css/x/xkv5q21rc.css';
import '../../css/o/om4lnzbpu.css';
import '../../css/o/oth6djvqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h_3p3v29z"/><path class="xkv5q21rc"/><path class="om4lnzbpu"/><path class="oth6djvqp"/></g>`,
		"fallback": "fmicon:check",
	});
}

export default Component;
