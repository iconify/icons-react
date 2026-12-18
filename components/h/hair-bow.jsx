import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gvzkvzeww.css';
import '../../css/u/uf9mqyaoz.css';
import '../../css/u/u0j-okbyv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gvzkvzeww"/><rect class="uf9mqyaoz"/><path class="u0j-okbyv"/></g>`,
		"fallback": "nodo:hair-bow",
	});
}

export default Component;
