import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lbl1ubbix.css';
import '../../css/l/l_mm-cbxh.css';
import '../../css/n/nowwtabic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lbl1ubbix"/><path class="l_mm-cbxh"/><path class="nowwtabic"/></g>`,
		"fallback": "fmicon:profile-tick",
	});
}

export default Component;
