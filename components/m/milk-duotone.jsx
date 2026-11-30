import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mx9wrzzxx.css';
import '../../css/y/yuf9zwh7j.css';
import '../../css/c/cgb9s1byn.css';
import '../../css/z/z47vugbpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mx9wrzzxx"/><path class="yuf9zwh7j"/><path class="cgb9s1byn"/><path class="z47vugbpo"/></g>`,
		"fallback": "kineticons:milk-duotone",
	});
}

export default Component;
