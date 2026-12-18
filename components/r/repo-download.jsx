import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gailuxt-b.css';
import '../../css/m/mav8cnaxr.css';
import '../../css/e/e7y5ayy4l.css';
import '../../css/w/w169wwp-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gailuxt-b"/><path class="mav8cnaxr"/><path class="e7y5ayy4l"/><line x1="9" x2="15" y1="7.5" y2="7.5"/><path class="w169wwp-q"/></g>`,
		"fallback": "nodo:repo-download",
	});
}

export default Component;
