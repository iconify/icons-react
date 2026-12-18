import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hsw_ibb3m.css';
import '../../css/a/atr8hqb_v.css';
import '../../css/y/yby38ep8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hsw_ibb3m"/><path class="atr8hqb_v"/><path class="yby38ep8t"/></g>`,
		"fallback": "kubai-line:map-pin-check",
	});
}

export default Component;
