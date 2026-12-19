import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/fct4qllag.css';
import '../../css/w/wc-mkpb2s.css';
import '../../css/s/s7hspcbza.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="fct4qllag"/><path class="wc-mkpb2s"/><path class="s7hspcbza"/></g>`,
		"fallback": "fmicon:cloud-notif-twotone",
	});
}

export default Component;
