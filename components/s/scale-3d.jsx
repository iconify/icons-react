import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lj91eqtga.css';
import '../../css/z/zwo7l2bph.css';
import '../../css/x/xeunebc-r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lj91eqtga"/><path class="zwo7l2bph"/><line x1="15" x2="20.5" y1="9" y2="3.5"/><path class="xeunebc-r"/></g>`,
		"fallback": "nodo:scale-3d",
	});
}

export default Component;
