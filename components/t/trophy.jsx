import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qvd830bse.css';
import '../../css/l/lk2oeublo.css';
import '../../css/v/vzwug5bzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qvd830bse"/><path class="lk2oeublo"/><line x1="12" x2="12" y1="14.5" y2="18"/><path class="vzwug5bzc"/></g>`,
		"fallback": "nodo:trophy",
	});
}

export default Component;
