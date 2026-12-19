import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/k/kq15rfbke.css';
import '../../css/r/r7ccp-b-u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="kq15rfbke"/><path class="r7ccp-b-u"/></g>`,
		"fallback": "fmicon:chart-2-twotone",
	});
}

export default Component;
