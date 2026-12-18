import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n5rjvcb7p.css';
import '../../css/k/kxsib4bum.css';
import '../../css/e/e9qwlmzsb.css';
import '../../css/s/su4zbuj-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="n5rjvcb7p"/><rect class="kxsib4bum"/><line x1="5" x2="7" y1="18.25" y2="18.25"/><line x1="17" x2="19" y1="18.25" y2="18.25"/><path class="e9qwlmzsb"/><path class="su4zbuj-q"/></g>`,
		"fallback": "nodo:pairing",
	});
}

export default Component;
