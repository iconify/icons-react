import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/z/z0b6c2ukf.css';
import '../../css/n/nl5a1j-mu.css';
import '../../css/n/n7o2wnzsv.css';
import '../../css/j/j2o1t1flu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="z0b6c2ukf"/><path class="nl5a1j-mu"/><path class="n7o2wnzsv"/><path class="j2o1t1flu"/></g>`,
		"fallback": "kubai-line:chart-gantt",
	});
}

export default Component;
