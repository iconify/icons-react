import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f2gmbjo6e.css';
import '../../css/b/bvz1o6bnn.css';
import '../../css/v/vk8fbtbvl.css';
import '../../css/s/sicawfb-i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f2gmbjo6e"/><path class="bvz1o6bnn"/><path class="vk8fbtbvl"/><path class="sicawfb-i"/></g>`,
		"fallback": "kineticons:terminal-duotone",
	});
}

export default Component;
