import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v9chr6b1n.css';
import '../../css/k/k1_-n74ql.css';
import '../../css/f/f1gyj31uu.css';
import '../../css/w/w9dd0tp8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="v9chr6b1n"/><circle class="k1_-n74ql"/><circle class="f1gyj31uu"/><line x1="15.75" x2="17.75" y1="14.5" y2="14.5"/><path class="w9dd0tp8i"/></g>`,
		"fallback": "nodo:action-camera",
	});
}

export default Component;
