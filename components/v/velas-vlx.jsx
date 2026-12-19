import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ee4xw4nbo.css';
import '../../css/h/hzop0zblr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ee4xw4nbo"/><path class="hzop0zblr"/></g>`,
		"fallback": "fmicon:velas-vlx",
	});
}

export default Component;
