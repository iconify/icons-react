import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/es2wxm_kd.css';
import '../../css/e/e7vdw55sl.css';
import '../../css/i/iccwyqbam.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="es2wxm_kd"/><path class="e7vdw55sl"/><path class="iccwyqbam"/></g>`,
		"fallback": "biskit:receipt-minus",
	});
}

export default Component;
