import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zict2q9lv.css';
import '../../css/r/rw20iabtv.css';
import '../../css/z/zrux1pp9k.css';
import '../../css/p/p5zs01_br.css';
import '../../css/r/rx2yh2b8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zict2q9lv"/><path class="rw20iabtv"/><path class="zrux1pp9k"/><path class="p5zs01_br"/><path class="rx2yh2b8c"/><path class="zict2q9lv"/></g>`,
		"fallback": "kineticons:hd-duotone",
	});
}

export default Component;
