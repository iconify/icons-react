import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/q/q7j0vmh9z.css';
import '../../css/x/x-2mhv47t.css';
import '../../css/o/oa05z_bqb.css';
import '../../css/x/xtsiitw-g.css';
import '../../css/t/thatvgbvx.css';
import '../../css/n/ng7kxlbsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="q7j0vmh9z"/><path class="x-2mhv47t"/><path class="oa05z_bqb"/><path class="xtsiitw-g"/><path class="thatvgbvx"/><path class="ng7kxlbsp"/></g>`,
		"fallback": "biskit:dice",
	});
}

export default Component;
