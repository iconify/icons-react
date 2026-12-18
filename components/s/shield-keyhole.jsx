import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/azbjede1t.css';
import '../../css/i/i6z4bnbgg.css';
import '../../css/u/uhvf3641p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="azbjede1t"/><path class="i6z4bnbgg"/><path class="uhvf3641p"/></g>`,
		"fallback": "biskit:shield-keyhole",
	});
}

export default Component;
