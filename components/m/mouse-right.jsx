import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/heyksv45q.css';
import '../../css/f/fpdeugbvx.css';
import '../../css/s/sm-3l3bqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="heyksv45q"/><path class="fpdeugbvx"/><path class="sm-3l3bqg"/></g>`,
		"fallback": "kineticons:mouse-right",
	});
}

export default Component;
