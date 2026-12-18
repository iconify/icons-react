import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgi6rxzak.css';
import '../../css/m/mg6-cvb3f.css';
import '../../css/m/m67oumbtd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hgi6rxzak"/><circle class="mg6-cvb3f"/><path class="m67oumbtd"/></g>`,
		"fallback": "nodo:wifi-calling",
	});
}

export default Component;
