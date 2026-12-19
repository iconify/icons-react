import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/l/l-ytb91qx.css';
import '../../css/c/cfu2lu2-k.css';
import '../../css/i/ihlf9lbkx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="l-ytb91qx"/><path class="cfu2lu2-k"/><path class="ihlf9lbkx"/></g>`,
		"fallback": "fmicon:tag-cross",
	});
}

export default Component;
