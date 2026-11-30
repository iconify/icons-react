import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/drosx-f4c.css';
import '../../css/t/tana2bs1y.css';
import '../../css/m/mzaatvbfv.css';
import '../../css/h/hsaq_kbtv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="drosx-f4c"/><path class="tana2bs1y"/><path class="mzaatvbfv"/><path class="hsaq_kbtv"/></g>`,
		"fallback": "kineticons:handle-bottom-right-duotone",
	});
}

export default Component;
