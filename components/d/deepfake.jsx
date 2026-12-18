import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ox2ejb2cv.css';
import '../../css/k/kk4eq6t4e.css';
import '../../css/e/eaq_-165t.css';
import '../../css/o/ogg7bacik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ox2ejb2cv"/><circle class="kk4eq6t4e"/><circle class="eaq_-165t"/><path class="ogg7bacik"/></g>`,
		"fallback": "nodo:deepfake",
	});
}

export default Component;
