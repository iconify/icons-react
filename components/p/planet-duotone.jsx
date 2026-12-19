import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/b_oy9obbq.css';
import '../../css/b/b_sw7pb6q.css';
import '../../css/f/foizgdb_w.css';
import '../../css/u/ujmuu3btx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="b_oy9obbq"/><path class="b_sw7pb6q"/></g><path class="foizgdb_w"/><path class="ujmuu3btx"/></g>`,
		"fallback": "fmicon:planet-duotone",
	});
}

export default Component;
