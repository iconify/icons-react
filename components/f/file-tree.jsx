import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/ppdgpdb6c.css';
import '../../css/a/a34teqiyq.css';
import '../../css/s/s7-2kiw5q.css';
import '../../css/h/hkd38uwac.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ppdgpdb6c"/><rect class="a34teqiyq"/><rect class="s7-2kiw5q"/><path class="hkd38uwac"/><line x1="6.5" x2="13" y1="11.5" y2="11.5"/></g>`,
		"fallback": "nodo:file-tree",
	});
}

export default Component;
