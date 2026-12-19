import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q_r4o_y-v.css';
import '../../css/q/q6pb-z32j.css';
import '../../css/t/t330cabtp.css';
import '../../css/y/yqh890bbn.css';
import '../../css/d/d5woasbxd.css';
import '../../css/r/r-7vfe2by.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q_r4o_y-v"/><path class="q6pb-z32j"/><path class="t330cabtp"/><path class="yqh890bbn"/><path class="d5woasbxd"/><path class="r-7vfe2by"/></g>`,
		"fallback": "fmicon:wallet-add-twotone",
	});
}

export default Component;
