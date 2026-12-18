import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/v/v7was8bsm.css';
import '../../css/l/lujkufbyc.css';
import '../../css/t/tr2ol_bkj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="v7was8bsm"/><circle class="lujkufbyc"/><path class="tr2ol_bkj"/></g>`,
		"fallback": "nodo:anxiety",
	});
}

export default Component;
