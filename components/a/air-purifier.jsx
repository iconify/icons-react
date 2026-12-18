import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rit15jh4l.css';
import '../../css/r/rrb5lc-af.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rit15jh4l"/><line x1="9" x2="15" y1="6.5" y2="6.5"/><path class="rrb5lc-af"/></g>`,
		"fallback": "nodo:air-purifier",
	});
}

export default Component;
