import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tnmxracry.css';
import '../../css/u/uw86u3beh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tnmxracry"/><rect class="uw86u3beh"/><line x1="5" x2="19" y1="12" y2="12"/></g>`,
		"fallback": "nodo:scan-document",
	});
}

export default Component;
