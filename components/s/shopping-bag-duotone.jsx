import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rmktywb5f.css';
import '../../css/k/kt63hcb8u.css';
import '../../css/f/fad3hp6nu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rmktywb5f"/><path class="kt63hcb8u"/><path class="fad3hp6nu"/><path class="rmktywb5f"/></g>`,
		"fallback": "kineticons:shopping-bag-duotone",
	});
}

export default Component;
