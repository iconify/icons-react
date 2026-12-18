import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uhqmnbc9b.css';
import '../../css/c/crbsdq5tp.css';
import '../../css/i/ij_ahpbdc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uhqmnbc9b"/><path class="crbsdq5tp"/><line x1="13.25" x2="10.25" y1="10.75" y2="14"/><path class="ij_ahpbdc"/></g>`,
		"fallback": "nodo:prescription-check",
	});
}

export default Component;
