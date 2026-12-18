import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/c/clbnbsbyb.css';
import '../../css/a/ay52vt3et.css';
import '../../css/q/qtghj-5nn.css';
import '../../css/y/ye67drb7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="clbnbsbyb"/><path class="ay52vt3et"/><path class="qtghj-5nn"/><path class="ye67drb7x"/></g>`,
		"fallback": "biskit:flag",
	});
}

export default Component;
