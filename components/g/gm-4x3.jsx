import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dbwss0bxe.css';
import '../../css/d/dwdj3_b_r.css';
import '../../css/d/d2xzfjbmy.css';
import '../../css/s/szufp9uzp.css';
import '../../css/u/u_5oqmb_b.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dbwss0bxe"/><path class="dwdj3_b_r"/><path class="d2xzfjbmy"/><path class="szufp9uzp"/><path class="u_5oqmb_b"/>`,
		"fallback": "flag:gm-4x3",
	});
}

export default Component;
