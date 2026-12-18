import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jcj45eiiy.css';
import '../../css/v/vmb_8pboo.css';
import '../../css/b/b6iy9ccgj.css';
import '../../css/u/uiosvqbkt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jcj45eiiy"/><rect class="vmb_8pboo"/><rect class="b6iy9ccgj"/><path class="uiosvqbkt"/></g>`,
		"fallback": "nodo:3d-glasses",
	});
}

export default Component;
