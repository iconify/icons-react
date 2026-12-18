import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wz8dwtj1k.css';
import '../../css/e/ebsqucuaz.css';
import '../../css/m/mhldgmbkz.css';
import '../../css/l/lxryh7b9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wz8dwtj1k"/><path class="ebsqucuaz"/><rect class="mhldgmbkz"/><line x1="18.75" x2="18.75" y1="3.5" y2="11.75"/><path class="lxryh7b9q"/></g>`,
		"fallback": "nodo:card-insert",
	});
}

export default Component;
