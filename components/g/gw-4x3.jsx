import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dyvvk6u1k.css';
import '../../css/m/m1g5lgbdl.css';
import '../../css/w/wcvjjkbdh.css';
import '../../css/l/lpwqa5bri.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dyvvk6u1k"/><path class="m1g5lgbdl"/><path class="wcvjjkbdh"/><path class="lpwqa5bri"/>`,
		"fallback": "flag:gw-4x3",
	});
}

export default Component;
