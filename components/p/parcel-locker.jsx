import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dau6xu-gm.css';
import '../../css/z/z1f32db3t.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dau6xu-gm"/><line x1="8" x2="8" y1="3" y2="21"/><line x1="16" x2="16" y1="3" y2="21"/><rect class="z1f32db3t"/><circle class="k5cuun4bu"/><line x1="3" x2="16" y1="15" y2="15"/><line x1="3" x2="8" y1="9" y2="9"/><line x1="16" x2="21" y1="12" y2="12"/></g>`,
		"fallback": "nodo:parcel-locker",
	});
}

export default Component;
