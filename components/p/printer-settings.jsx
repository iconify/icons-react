import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kziqkmbpe.css';
import '../../css/r/rfqpt12ha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kziqkmbpe"/><path class="rfqpt12ha"/></g>`,
		"fallback": "nodo:printer-settings",
	});
}

export default Component;
