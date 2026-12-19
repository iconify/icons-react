import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qe52kqb2d.css';
import '../../css/d/dc5vknbtb.css';
import '../../css/x/xnw7m8b2i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qe52kqb2d"/><path class="dc5vknbtb"/><path class="xnw7m8b2i"/></g>`,
		"fallback": "fmicon:wallet-2",
	});
}

export default Component;
