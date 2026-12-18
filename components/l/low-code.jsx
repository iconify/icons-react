import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hbof9edgd.css';
import '../../css/d/dx4cwdvsn.css';
import '../../css/g/gas01mbse.css';
import '../../css/a/adc1ulbco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="hbof9edgd"/><rect class="dx4cwdvsn"/><rect class="gas01mbse"/><path class="adc1ulbco"/></g>`,
		"fallback": "nodo:low-code",
	});
}

export default Component;
