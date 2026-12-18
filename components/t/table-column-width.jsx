import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wcfb1jwjl.css';
import '../../css/r/re0w08bxb.css';
import '../../css/g/ggz7-0wly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wcfb1jwjl"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="12" x2="12" y1="3" y2="21"/><line x1="9.5" x2="5.5" y1="5" y2="5"/><path class="re0w08bxb"/><line x1="14.5" x2="18.5" y1="5" y2="5"/><path class="ggz7-0wly"/></g>`,
		"fallback": "nodo:table-column-width",
	});
}

export default Component;
