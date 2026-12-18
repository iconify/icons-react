import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fbyh-mbqv.css';
import '../../css/c/c771903ds.css';
import '../../css/w/w0mvx_plu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="fbyh-mbqv"/><rect class="c771903ds"/><path class="w0mvx_plu"/><line x1="14.75" x2="14.75" y1="14.5" y2="17.5"/><line x1="8" x2="8" y1="14.5" y2="17.5"/></g>`,
		"fallback": "nodo:pencil-case",
	});
}

export default Component;
