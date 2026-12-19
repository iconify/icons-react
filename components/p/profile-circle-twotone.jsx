import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xy6ov5b8l.css';
import '../../css/t/timiurtfk.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xy6ov5b8l"/><path class="timiurtfk"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:profile-circle-twotone",
	});
}

export default Component;
