import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a18mbdcmr.css';
import '../../css/p/p2f7s88zd.css';
import '../../css/j/jxvmjz-7k.css';
import '../../css/l/lvdsfkimr.css';
import '../../css/o/obcs1cbgf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a18mbdcmr"/><path class="p2f7s88zd"/><path class="jxvmjz-7k"/><path class="lvdsfkimr"/><path class="obcs1cbgf"/></g>`,
		"fallback": "fmicon:microphone-2",
	});
}

export default Component;
