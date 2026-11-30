import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/if4qhpxhy.css';
import '../../css/j/jm1dx-b1h.css';
import '../../css/x/xrmpbbbfu.css';
import '../../css/d/d4p0zrbcf.css';
import '../../css/h/hldo3t_ml.css';
import '../../css/f/fm3jhdoaf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="if4qhpxhy"/><path class="jm1dx-b1h"/><path class="xrmpbbbfu"/><path class="d4p0zrbcf"/><path class="hldo3t_ml"/><path class="fm3jhdoaf"/></g>`,
		"fallback": "kineticons:link-2-duotone",
	});
}

export default Component;
