import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y3vv-4yvr.css';
import '../../css/r/rtm4w-_gm.css';
import '../../css/e/edd1q3bvp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y3vv-4yvr"/><path class="rtm4w-_gm"/><path class="edd1q3bvp"/></g>`,
		"fallback": "kubai-line:vault",
	});
}

export default Component;
