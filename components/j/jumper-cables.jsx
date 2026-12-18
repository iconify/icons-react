import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rp61ajb3r.css';
import '../../css/h/he-x1khnu.css';
import '../../css/p/p5zpfywxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rp61ajb3r"/><rect class="he-x1khnu"/><path class="p5zpfywxa"/></g>`,
		"fallback": "nodo:jumper-cables",
	});
}

export default Component;
