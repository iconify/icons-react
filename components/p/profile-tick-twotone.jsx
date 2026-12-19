import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/igyb4ubbz.css';
import '../../css/r/rdoo6ab_k.css';
import '../../css/n/nowwtabic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="igyb4ubbz"/><path class="rdoo6ab_k"/><path class="nowwtabic"/></g>`,
		"fallback": "fmicon:profile-tick-twotone",
	});
}

export default Component;
