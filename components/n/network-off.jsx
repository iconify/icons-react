import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eetaqac7z.css';
import '../../css/w/wd4nwzh_q.css';
import '../../css/p/p-wgtjjbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="eetaqac7z"/><rect class="wd4nwzh_q"/><path class="p-wgtjjbq"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:network-off",
	});
}

export default Component;
