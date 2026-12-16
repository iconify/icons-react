import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/oow5rsbzu.css';
import '../../css/j/jb30jnbsl.css';
import '../../css/g/garfggb5n.css';
import '../../css/a/aj-oybvfp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="oow5rsbzu wm-k"/><path class="jb30jnbsl"/><path class="garfggb5n"/><path class="aj-oybvfp wm-s"/></g>`,
		"fallback": "withicons-bauhaus:server-crash",
	});
}

export default Component;
