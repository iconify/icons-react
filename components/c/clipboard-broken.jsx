import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mtobyyvwx.css';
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
		"content": `<g class="hntgybcog"><path class="mtobyyvwx"/><path class="xjk7mj0_v"/><path class="s-4bh2bgk"/></g>`,
		"fallback": "fmicon:clipboard-broken",
	});
}

export default Component;
