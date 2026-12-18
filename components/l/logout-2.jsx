import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pvwol9bvc.css';
import '../../css/i/ifwzj7yms.css';
import '../../css/o/o8vvx-uyt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pvwol9bvc"/><path class="ifwzj7yms"/><path class="o8vvx-uyt"/></g>`,
		"fallback": "biskit:logout-2",
	});
}

export default Component;
