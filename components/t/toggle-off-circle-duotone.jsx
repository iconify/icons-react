import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/us3khtbqg.css';
import '../../css/u/uc4czw1ll.css';
import '../../css/c/cdeij_qbt.css';
import '../../css/a/a8k_tvr3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="us3khtbqg"/><path class="uc4czw1ll"/></g><path class="cdeij_qbt"/><path class="a8k_tvr3q"/></g>`,
		"fallback": "fmicon:toggle-off-circle-duotone",
	});
}

export default Component;
