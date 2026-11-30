import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/je601vgdl.css';
import '../../css/g/gme1ggm9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="je601vgdl"/><path class="je601vgdl"/><path class="gme1ggm9b"/></g>`,
		"fallback": "kineticons:leaf-duotone",
	});
}

export default Component;
