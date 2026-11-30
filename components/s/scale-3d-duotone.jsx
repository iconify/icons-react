import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/f/fucz2bjlj.css';
import '../../css/f/fdg3ugbpt.css';
import '../../css/d/d5t4g0b0x.css';
import '../../css/h/h7i_lgrlt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="fucz2bjlj"/><path class="fdg3ugbpt"/><path class="d5t4g0b0x"/><path class="h7i_lgrlt"/></g>`,
		"fallback": "kineticons:scale-3d-duotone",
	});
}

export default Component;
