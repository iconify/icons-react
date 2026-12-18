import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/agw4xvdvy.css';
import '../../css/a/afwd-dllt.css';
import '../../css/z/zgau9oblh.css';
import '../../css/z/zpj0aeb_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="agw4xvdvy"/><path class="afwd-dllt"/><circle class="zgau9oblh"/><path class="zpj0aeb_e"/></g>`,
		"fallback": "nodo:time-zone-plus",
	});
}

export default Component;
