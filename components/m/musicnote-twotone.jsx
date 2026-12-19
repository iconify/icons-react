import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zulq-61iw.css';
import '../../css/k/kq4-6ooav.css';
import '../../css/y/y_cu2yvdp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zulq-61iw"/><path class="kq4-6ooav"/><path class="y_cu2yvdp"/></g>`,
		"fallback": "fmicon:musicnote-twotone",
	});
}

export default Component;
