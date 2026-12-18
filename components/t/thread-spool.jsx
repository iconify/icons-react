import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jg8n9ccbv.css';
import '../../css/g/gw_whdbkg.css';
import '../../css/b/bg89gyb1i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jg8n9ccbv"/><rect class="gw_whdbkg"/><path class="bg89gyb1i"/></g>`,
		"fallback": "nodo:thread-spool",
	});
}

export default Component;
