import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k7yn8bboo.css';
import '../../css/a/asbknmbpr.css';
import '../../css/j/j_45kevra.css';
import '../../css/b/bay5dw6ek.css';
import '../../css/a/ag9rpsb-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k7yn8bboo"/><path class="asbknmbpr"/><path class="j_45kevra"/><path class="bay5dw6ek"/><path class="ag9rpsb-d"/></g>`,
		"fallback": "biskit:shopping-cart",
	});
}

export default Component;
