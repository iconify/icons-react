import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cbmi5lcmf.css';
import '../../css/q/qnuxru5vw.css';
import '../../css/o/oog5-uwbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cbmi5lcmf"/><path class="qnuxru5vw"/><path class="oog5-uwbe"/></g>`,
		"fallback": "fmicon:teacher-twotone",
	});
}

export default Component;
