import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l54kqgbol.css';
import '../../css/d/d2k1as4zv.css';
import '../../css/m/m8c285yip.css';
import '../../css/x/xhsg1-bwf.css';
import '../../css/y/yu9il7bdq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l54kqgbol"/><path class="d2k1as4zv"/><circle class="m8c285yip"/><circle class="xhsg1-bwf"/><circle class="yu9il7bdq"/></g>`,
		"fallback": "nodo:raccoon",
	});
}

export default Component;
