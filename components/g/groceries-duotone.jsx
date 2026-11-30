import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h3a-npuav.css';
import '../../css/f/fkf_gcbra.css';
import '../../css/i/ids3fnbis.css';
import '../../css/j/jl29_kbzo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h3a-npuav"/><path class="fkf_gcbra"/><path class="ids3fnbis"/><path class="h3a-npuav"/><path class="jl29_kbzo"/></g>`,
		"fallback": "kineticons:groceries-duotone",
	});
}

export default Component;
