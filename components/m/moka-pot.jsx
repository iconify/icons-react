import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u9rt0ebql.css';
import '../../css/f/fn9n08b9b.css';
import '../../css/h/hc-m52bre.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u9rt0ebql"/><line x1="8.28" x2="14.11" y1="11.44" y2="11.44"/><circle class="fn9n08b9b"/><path class="hc-m52bre"/></g>`,
		"fallback": "nodo:moka-pot",
	});
}

export default Component;
