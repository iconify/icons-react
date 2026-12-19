import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sn-vsbczf.css';
import '../../css/r/ri-4zwbya.css';
import '../../css/h/hldyijfof.css';
import '../../css/v/vo16p1qms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sn-vsbczf"/><path class="ri-4zwbya"/><path class="hldyijfof"/><path class="vo16p1qms"/></g>`,
		"fallback": "fmicon:home-hashtag-outline",
	});
}

export default Component;
