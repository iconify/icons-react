import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/ddq1uipss.css';
import '../../css/t/th6c18bzv.css';
import '../../css/g/gmadaybic.css';
import '../../css/s/se-281b6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ddq1uipss"/><circle class="th6c18bzv"/><rect class="gmadaybic"/><circle class="se-281b6h"/></g>`,
		"fallback": "nodo:body-camera",
	});
}

export default Component;
