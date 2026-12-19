import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zsx3jqgti.css';
import '../../css/q/qsn4a2beh.css';
import '../../css/r/rcqq40hky.css';
import '../../css/f/f1rw0ppfr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zsx3jqgti"/><path class="qsn4a2beh"/><path class="rcqq40hky"/><path class="f1rw0ppfr"/></g>`,
		"fallback": "fmicon:trade-twotone",
	});
}

export default Component;
