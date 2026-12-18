import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mh8nwsblc.css';
import '../../css/p/pqv98cxst.css';
import '../../css/a/a17h8mbsv.css';
import '../../css/d/drbsd3b3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mh8nwsblc"/><line x1="5.5" x2="5.5" y1="8.5" y2="12"/><line x1="13.5" x2="13.5" y1="8.5" y2="12"/><rect class="pqv98cxst"/><path class="a17h8mbsv"/><circle class="drbsd3b3l"/><line x1="13" x2="13" y1="16.5" y2="21"/></g>`,
		"fallback": "nodo:pushcart",
	});
}

export default Component;
