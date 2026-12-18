import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/u/udgt8jbvl.css';
import '../../css/d/dcnu9ccyf.css';
import '../../css/o/okcjb39hk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="udgt8jbvl"/><path class="dcnu9ccyf"/><path class="okcjb39hk"/></g>`,
		"fallback": "biskit:speaker",
	});
}

export default Component;
