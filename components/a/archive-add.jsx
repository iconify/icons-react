import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bn69gi6rd.css';
import '../../css/f/fh4ut6a5m.css';
import '../../css/f/f_lg2lbcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bn69gi6rd"/><path class="fh4ut6a5m"/><path class="f_lg2lbcd"/></g>`,
		"fallback": "fmicon:archive-add",
	});
}

export default Component;
