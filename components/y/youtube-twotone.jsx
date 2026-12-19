import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/vhwao-7ne.css';
import '../../css/y/yo2e4o52k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="vhwao-7ne"/><path class="yo2e4o52k"/></g>`,
		"fallback": "fmicon:youtube-twotone",
	});
}

export default Component;
