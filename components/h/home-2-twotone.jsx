import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l7hkdrlqk.css';
import '../../css/j/jzydnzbqc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l7hkdrlqk"/><path class="jzydnzbqc"/></g>`,
		"fallback": "fmicon:home-2-twotone",
	});
}

export default Component;
