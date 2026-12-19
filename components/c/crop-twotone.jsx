import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xvhl10b8k.css';
import '../../css/k/kfu4l8bwt.css';
import '../../css/w/wm233zu6l.css';
import '../../css/a/a2xm99b6k.css';
import '../../css/t/t59ifd-rr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xvhl10b8k"/><path class="kfu4l8bwt"/><path class="wm233zu6l"/><path class="a2xm99b6k"/><path class="t59ifd-rr"/></g>`,
		"fallback": "fmicon:crop-twotone",
	});
}

export default Component;
