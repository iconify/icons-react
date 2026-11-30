import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vcc7yrgyx.css';
import '../../css/s/sm-3l3bqg.css';
import '../../css/h/heyksv45q.css';
import '../../css/f/fpdeugbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vcc7yrgyx"/><path class="sm-3l3bqg"/><path class="heyksv45q"/><path class="fpdeugbvx"/><path class="sm-3l3bqg"/></g>`,
		"fallback": "kineticons:mouse-right-duotone",
	});
}

export default Component;
