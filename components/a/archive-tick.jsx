import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f_lg2lbcd.css';
import '../../css/x/xfgdljd8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f_lg2lbcd"/><path class="xfgdljd8u"/></g>`,
		"fallback": "fmicon:archive-tick",
	});
}

export default Component;
