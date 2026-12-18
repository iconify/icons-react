import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ci958qv5r.css';
import '../../css/q/q7q54zb_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ci958qv5r"/><path class="q7q54zb_g"/>`,
		"fallback": "pikaicons:user-circle-contrast",
	});
}

export default Component;
