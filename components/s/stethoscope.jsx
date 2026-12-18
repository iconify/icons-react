import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xqk--fbfr.css';
import '../../css/a/adywpbr1z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xqk--fbfr"/><circle class="adywpbr1z"/></g>`,
		"fallback": "nodo:stethoscope",
	});
}

export default Component;
