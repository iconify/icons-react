import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/utfjfs0bq.css';
import '../../css/k/k5w2_1xfk.css';
import '../../css/b/b15mnbbvy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="utfjfs0bq"/><path class="k5w2_1xfk"/><line x1="12" x2="12" y1="7.5" y2="4.25"/><path class="b15mnbbvy"/></g>`,
		"fallback": "nodo:hand-sanitizer",
	});
}

export default Component;
