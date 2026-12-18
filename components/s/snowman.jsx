import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cv_7_4bvk.css';
import '../../css/j/j0w7jdwqh.css';
import '../../css/m/mvj9hxb9h.css';
import '../../css/w/w3c_g5ymu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="cv_7_4bvk"/><circle class="j0w7jdwqh"/><line x1="6.5" x2="3.75" y1="12.5" y2="10.25"/><line x1="17.5" x2="20.25" y1="12.5" y2="10.25"/><circle class="mvj9hxb9h"/><circle class="w3c_g5ymu"/></g>`,
		"fallback": "nodo:snowman",
	});
}

export default Component;
