import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uvucxbcyp.css';
import '../../css/t/tirliwr1x.css';
import '../../css/v/v-k_hsebp.css';
import '../../css/a/azvjj3f1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="uvucxbcyp"/><path class="tirliwr1x"/><path class="v-k_hsebp"/><path class="azvjj3f1b"/></g>`,
		"fallback": "kineticons:corner-left-down-duotone",
	});
}

export default Component;
