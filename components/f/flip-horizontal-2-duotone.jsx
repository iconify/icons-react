import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l5-c-l2gs.css';
import '../../css/w/wy09dwbbb.css';
import '../../css/h/hj3tvme5p.css';
import '../../css/z/zypd6obgf.css';
import '../../css/c/cl4g72wih.css';
import '../../css/h/hf617yxtt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l5-c-l2gs"/><path class="wy09dwbbb"/><path class="hj3tvme5p"/><path class="zypd6obgf"/><path class="cl4g72wih"/><path class="hf617yxtt"/><path class="l5-c-l2gs"/><path class="wy09dwbbb"/></g>`,
		"fallback": "kineticons:flip-horizontal-2-duotone",
	});
}

export default Component;
