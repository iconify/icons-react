import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xmahh7b9t.css';
import '../../css/q/qy4e2ebar.css';
import '../../css/t/t63bvccrv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xmahh7b9t"/><circle class="qy4e2ebar"/><path class="t63bvccrv"/></g>`,
		"fallback": "nodo:wax-seal",
	});
}

export default Component;
