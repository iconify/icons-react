import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xhqpmhbxp.css';
import '../../css/h/hc03yfquf.css';
import '../../css/k/kqg42j1sv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xhqpmhbxp"/><path class="hc03yfquf"/><path class="kqg42j1sv"/></g>`,
		"fallback": "biskit:support-24h",
	});
}

export default Component;
