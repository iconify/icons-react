import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mv90aq83t.css';
import '../../css/y/y9rw61d7o.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/m/mjdc5sk6k.css';
import '../../css/p/p57nu0gvp.css';
import '../../css/i/i9vkbabus.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mv90aq83t"/><path class="y9rw61d7o"/><path class="xhoh5ub6f"/><path class="mjdc5sk6k"/><path class="mv90aq83t"/><path class="p57nu0gvp"/><path class="i9vkbabus"/></g>`,
		"fallback": "kineticons:dome-duotone",
	});
}

export default Component;
