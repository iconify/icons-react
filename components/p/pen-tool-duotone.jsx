import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/g/g988ahb1f.css';
import '../../css/k/khq8thb0s.css';
import '../../css/b/btx_tmvqx.css';
import '../../css/f/fjw6n355n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="g988ahb1f"/><path class="khq8thb0s"/><path class="btx_tmvqx"/><path class="fjw6n355n"/></g>`,
		"fallback": "kineticons:pen-tool-duotone",
	});
}

export default Component;
