import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fo1d_6bwx.css';
import '../../css/x/xjk7mj0_v.css';
import '../../css/s/s-4bh2bgk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fo1d_6bwx"/><path class="xjk7mj0_v"/><path class="s-4bh2bgk"/></g>`,
		"fallback": "fmicon:clipboard",
	});
}

export default Component;
