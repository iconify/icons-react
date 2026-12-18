import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/undxjch9f.css';
import '../../css/v/v-ism6bsv.css';
import '../../css/k/km_dgrbnt.css';
import '../../css/j/j9bg-8bwo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="undxjch9f"/><circle class="v-ism6bsv"/><circle class="km_dgrbnt"/><circle class="j9bg-8bwo"/><line x1="10" x2="14" y1="18.25" y2="18.25"/></g>`,
		"fallback": "nodo:remote-control",
	});
}

export default Component;
