import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iw4za_bno.css';
import '../../css/e/eejuy2bog.css';
import '../../css/f/fxklxgb1c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iw4za_bno"/><circle class="eejuy2bog"/><path class="fxklxgb1c"/></g>`,
		"fallback": "nodo:chicken",
	});
}

export default Component;
