import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/my1fqh17p.css';
import '../../css/a/aqndflbtb.css';
import '../../css/g/gzewpmcnl.css';
import '../../css/u/u-2ivqbit.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="my1fqh17p"/><rect class="aqndflbtb"/><circle class="gzewpmcnl"/><path class="u-2ivqbit"/></g>`,
		"fallback": "nodo:sunscreen",
	});
}

export default Component;
