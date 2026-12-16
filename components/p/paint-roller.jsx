import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dkdd3n86d.css';
import '../../css/k/krp8nk1qk.css';
import '../../css/f/f_c50jnav.css';
import '../../css/m/m-6zr7brg.css';
import '../../css/l/l4vfrb4mv.css';
import '../../css/i/i9_2wjstg.css';
import '../../css/h/h4969fbdp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="dkdd3n86d"/><path class="krp8nk1qk"/><path class="f_c50jnav wm-k"/><path class="m-6zr7brg wm-a"/><path class="l4vfrb4mv"/><path class="i9_2wjstg"/><path class="h4969fbdp wm-shine"/></g>`,
		"fallback": "withicons-kawaii:paint-roller",
	});
}

export default Component;
