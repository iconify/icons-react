import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p8ax-vapv.css';
import '../../css/g/gv72q41jc.css';
import '../../css/v/vr0qxbbvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p8ax-vapv"/><circle class="gv72q41jc"/><path class="vr0qxbbvf"/></g>`,
		"fallback": "nodo:red-eye",
	});
}

export default Component;
