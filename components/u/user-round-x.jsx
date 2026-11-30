import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dm9erwber.css';
import '../../css/p/pklnps7tv.css';
import '../../css/l/l66__849w.css';
import '../../css/j/jftc9fpkx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dm9erwber"/><path class="pklnps7tv"/><path class="l66__849w"/><path class="jftc9fpkx"/></g>`,
		"fallback": "kineticons:user-round-x",
	});
}

export default Component;
