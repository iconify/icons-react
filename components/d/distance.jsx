import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kyf5vvbjd.css';
import '../../css/i/ic-z17z0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kyf5vvbjd"/><line x1="6" x2="18" y1="17.5" y2="17.5"/><path class="ic-z17z0g"/></g>`,
		"fallback": "nodo:distance",
	});
}

export default Component;
