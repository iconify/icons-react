import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rqq464eso.css';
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
		"content": `<g class="hntgybcog"><path class="rqq464eso"/><line x1="9" x2="15" y1="16" y2="16"/><circle class="seobvyb4q"/><circle class="lnu6ssr-l"/><line x1="5.5" x2="18" y1="10.5" y2="10.5"/><line x1="11.5" x2="11.5" y1="6" y2="10.5"/></g>`,
		"fallback": "nodo:car",
	});
}

export default Component;
