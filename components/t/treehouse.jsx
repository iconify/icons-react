import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/almid5aww.css';
import '../../css/j/j8on8ybdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="almid5aww"/><line x1="3.5" x2="20.5" y1="14.5" y2="14.5"/><path class="j8on8ybdy"/></g>`,
		"fallback": "nodo:treehouse",
	});
}

export default Component;
