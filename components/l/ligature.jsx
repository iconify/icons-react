import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dlmn5hb_m.css';
import '../../css/d/d1l9zybnu.css';
import '../../css/l/lymn1951z.css';
import '../../css/s/s7bcm8ban.css';
import '../../css/k/kpqx3kqbl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dlmn5hb_m"/><path class="d1l9zybnu"/><path class="lymn1951z"/><path class="s7bcm8ban"/><path class="kpqx3kqbl"/></g>`,
		"fallback": "kineticons:ligature",
	});
}

export default Component;
