import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/klryr4t7l.css';
import '../../css/a/aidg_ybvy.css';
import '../../css/v/v06wws4gt.css';
import '../../css/n/n6_rrqi1e.css';
import '../../css/j/j9tjkwb6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="klryr4t7l"/><path class="aidg_ybvy"/></g><path class="v06wws4gt"/><path class="n6_rrqi1e"/><path class="j9tjkwb6n"/></g>`,
		"fallback": "fmicon:forward-5-seconds-duotone",
	});
}

export default Component;
