import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/as0vl8b8n.css';
import '../../css/f/fwsgfv-gw.css';
import '../../css/r/rjw45wbgs.css';
import '../../css/h/h97dh4bay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="as0vl8b8n"/><circle class="fwsgfv-gw"/><circle class="rjw45wbgs"/><circle class="h97dh4bay"/></g>`,
		"fallback": "nodo:mushroom",
	});
}

export default Component;
