import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r57v67-ir.css';
import '../../css/s/seobvyb4q.css';
import '../../css/l/lnu6ssr-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r57v67-ir"/><line x1="9" x2="15" y1="16" y2="16"/><circle class="seobvyb4q"/><circle class="lnu6ssr-l"/><line x1="7.5" x2="18.5" y1="11.5" y2="11.5"/><line x1="2.75" x2="5.5" y1="9.5" y2="9.5"/></g>`,
		"fallback": "nodo:sports-car",
	});
}

export default Component;
