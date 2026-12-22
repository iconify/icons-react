import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/weokchb_t.css';
import '../../css/t/t4ejn-81u.css';
import '../../css/v/v6-7r4blb.css';
import '../../css/t/tdl0s1b5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="weokchb_t"/><path class="t4ejn-81u"/><path class="v6-7r4blb"/><path class="tdl0s1b5v"/></g>`,
		"fallback": "matita:fish-off",
	});
}

export default Component;
