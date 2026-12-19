import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qysfrpbsr.css';
import '../../css/h/hs-r44b0c.css';
import '../../css/g/goxzapdqz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="qysfrpbsr"/><path class="hs-r44b0c"/><path class="goxzapdqz"/></g>`,
		"fallback": "fmicon:received-twotone",
	});
}

export default Component;
