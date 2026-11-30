import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/l/lr02_ebwb.css';
import '../../css/y/y_n3-ac6s.css';
import '../../css/b/brr1jpb5w.css';
import '../../css/r/rnflz1xkg.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/r/rvyr4rrtx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="lr02_ebwb"/><path class="y_n3-ac6s"/><path class="brr1jpb5w"/><path class="rnflz1xkg"/><path class="sxs-rfblv"/><path class="rvyr4rrtx"/></g>`,
		"fallback": "kineticons:mic-off-duotone",
	});
}

export default Component;
