import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sk6v-sbdi.css';
import '../../css/k/kqt7cyb5c.css';
import '../../css/p/pftzn40xz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="sk6v-sbdi"/><rect class="kqt7cyb5c"/><path class="pftzn40xz"/><line x1="2.75" x2="21.25" y1="19.5" y2="19.5"/></g>`,
		"fallback": "nodo:letter-tiles",
	});
}

export default Component;
