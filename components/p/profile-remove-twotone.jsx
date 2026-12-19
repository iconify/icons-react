import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m9ecpb3bt.css';
import '../../css/u/u5-uxtbcv.css';
import '../../css/n/nowwtabic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m9ecpb3bt"/><path class="u5-uxtbcv"/><path class="nowwtabic"/></g>`,
		"fallback": "fmicon:profile-remove-twotone",
	});
}

export default Component;
