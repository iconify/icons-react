import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/h/h37vhqbzv.css';
import '../../css/z/zmg8rgt0u.css';
import '../../css/s/sctnqwbev.css';
import '../../css/l/ln8ap80rn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="n1xnc4fyw"/><path class="h37vhqbzv"/><path class="zmg8rgt0u"/><path class="sctnqwbev"/><path class="ln8ap80rn"/></g>`,
		"fallback": "kineticons:crosshair-duotone",
	});
}

export default Component;
