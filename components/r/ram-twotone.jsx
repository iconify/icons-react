import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p6wa3hbsn.css';
import '../../css/r/rsfajjbaj.css';
import '../../css/r/r_y-uobkx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p6wa3hbsn"/><path class="rsfajjbaj"/><path class="r_y-uobkx"/></g>`,
		"fallback": "fmicon:ram-twotone",
	});
}

export default Component;
