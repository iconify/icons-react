import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b4_qh8tai.css';
import '../../css/f/fmma7fifq.css';
import '../../css/l/l7ajxi8vh.css';
import '../../css/m/m-t_dfbvg.css';
import '../../css/q/qdujxgbnu.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="b4_qh8tai"/><path class="fmma7fifq"/><path class="l7ajxi8vh"/><path class="m-t_dfbvg"/><path class="qdujxgbnu"/><path class="h5aasnoaq"/></g>`,
		"fallback": "kineticons:wine-off-duotone",
	});
}

export default Component;
