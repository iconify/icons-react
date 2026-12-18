import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tafpb-bae.css';
import '../../css/a/al14g-45j.css';
import '../../css/x/xk4kwkbbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="tafpb-bae"/><line x1="6.5" x2="14.5" y1="10" y2="10"/><circle class="al14g-45j"/><path class="xk4kwkbbq"/><line x1="10" x2="14" y1="18.5" y2="15.5"/></g>`,
		"fallback": "nodo:laminator",
	});
}

export default Component;
