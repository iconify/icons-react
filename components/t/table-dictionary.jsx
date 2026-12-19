import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x7f8rwjla.css';
import '../../css/d/dikj348wq.css';
import '../../css/v/vrznc97gk.css';
import '../../css/s/s84fmxu4z.css';
import '../../css/e/edfovtbvg.css';
import '../../css/a/ais5cr3rh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x7f8rwjla"/><path class="dikj348wq"/><path class="vrznc97gk"/><path class="s84fmxu4z"/><path class="edfovtbvg"/><path class="ais5cr3rh"/></g>`,
		"fallback": "iconaut:table-dictionary",
	});
}

export default Component;
