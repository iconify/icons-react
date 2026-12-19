import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i_k2bdccx.css';
import '../../css/v/vkbms9biy.css';
import '../../css/b/b6rns6bmi.css';
import '../../css/l/l4manjb2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i_k2bdccx"/><path class="vkbms9biy"/><path class="b6rns6bmi"/><path class="l4manjb2w"/></g>`,
		"fallback": "fmicon:home-trend-down-broken",
	});
}

export default Component;
