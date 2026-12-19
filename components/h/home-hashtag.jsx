import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m-c6nlbiz.css';
import '../../css/p/pwd56nvnv.css';
import '../../css/l/lil8b2mzo.css';
import '../../css/g/g61emccqb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m-c6nlbiz"/><path class="pwd56nvnv"/><path class="lil8b2mzo"/><path class="g61emccqb"/></g>`,
		"fallback": "fmicon:home-hashtag",
	});
}

export default Component;
