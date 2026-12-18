import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a70av4bke.css';
import '../../css/v/v3ui0bcvs.css';
import '../../css/w/w3_4ah0hn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a70av4bke"/><line x1="9.5" x2="16" y1="14.75" y2="7"/><circle class="v3ui0bcvs"/><path class="w3_4ah0hn"/></g>`,
		"fallback": "nodo:wiper",
	});
}

export default Component;
