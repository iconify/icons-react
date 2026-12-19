import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/s91xdm3xk.css';
import '../../css/h/h81grfqvz.css';
import '../../css/m/mn2xkccnm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="s91xdm3xk"/><path class="h81grfqvz"/><path class="mn2xkccnm"/></g>`,
		"fallback": "fmicon:like-tag-broken",
	});
}

export default Component;
