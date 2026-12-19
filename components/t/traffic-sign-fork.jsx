import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qq74lbb6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qq74lbb6w"/>`,
		"fallback": "qingicon:traffic-sign-fork",
	});
}

export default Component;
