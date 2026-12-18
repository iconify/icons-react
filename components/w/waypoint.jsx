import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fxwnb7vgp.css';
import '../../css/b/bopi9b9jn.css';
import '../../css/c/cijjbmato.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="fxwnb7vgp"/><circle class="bopi9b9jn"/><path class="cijjbmato"/><line x1="6.41" x2="10.25" y1="17.59" y2="13.75"/><line x1="13.75" x2="17.59" y1="10.25" y2="6.41"/></g>`,
		"fallback": "nodo:waypoint",
	});
}

export default Component;
