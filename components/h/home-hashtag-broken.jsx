import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w5ap0ob3x.css';
import '../../css/l/lil8b2mzo.css';
import '../../css/g/g61emccqb.css';
import '../../css/i/i_k2bdccx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w5ap0ob3x"/><path class="lil8b2mzo"/><path class="g61emccqb"/><path class="i_k2bdccx"/></g>`,
		"fallback": "fmicon:home-hashtag-broken",
	});
}

export default Component;
