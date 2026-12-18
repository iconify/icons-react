import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gxazf4bsz.css';
import '../../css/j/jce6cmb-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gxazf4bsz"/><path class="jce6cmb-t"/></g>`,
		"fallback": "nodo:flame",
	});
}

export default Component;
