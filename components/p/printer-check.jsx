import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kziqkmbpe.css';
import '../../css/o/okj_o_bhr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kziqkmbpe"/><path class="okj_o_bhr"/></g>`,
		"fallback": "nodo:printer-check",
	});
}

export default Component;
