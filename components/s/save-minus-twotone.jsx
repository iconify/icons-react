import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdfn3ibgu.css';
import '../../css/z/zx33ln8of.css';
import '../../css/s/s1rj_kbwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vdfn3ibgu"/><path class="zx33ln8of"/><path class="s1rj_kbwk"/></g>`,
		"fallback": "fmicon:save-minus-twotone",
	});
}

export default Component;
