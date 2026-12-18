import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j78w0m21j.css';
import '../../css/f/fldoe0pgz.css';
import '../../css/t/tm2jjrbfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="j78w0m21j"/><path class="fldoe0pgz"/><circle class="tm2jjrbfq"/></g>`,
		"fallback": "nodo:swatches",
	});
}

export default Component;
