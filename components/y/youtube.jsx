import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/vhwao-7ne.css';
import '../../css/x/xcpbe3b-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="vhwao-7ne"/><path class="xcpbe3b-l"/></g>`,
		"fallback": "fmicon:youtube",
	});
}

export default Component;
