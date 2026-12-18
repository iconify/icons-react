import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-aluxb2e.css';
import '../../css/d/de2qrel7t.css';
import '../../css/v/v16mdw1kj.css';
import '../../css/r/rk6rqnmcq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="y-aluxb2e"/><path class="de2qrel7t"/><circle class="v16mdw1kj"/><path class="rk6rqnmcq"/></g>`,
		"fallback": "nodo:user-award",
	});
}

export default Component;
