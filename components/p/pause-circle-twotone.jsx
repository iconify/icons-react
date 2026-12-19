import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e8qunufkg.css';
import '../../css/y/ybxcnsbjc.css';
import '../../css/h/hl24try4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e8qunufkg"/><path class="ybxcnsbjc"/><path class="hl24try4h"/></g>`,
		"fallback": "fmicon:pause-circle-twotone",
	});
}

export default Component;
