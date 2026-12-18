import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uc8iacbnn.css';
import '../../css/h/hx-rxnbzw.css';
import '../../css/m/m7thmobns.css';
import '../../css/s/s68dw8boa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uc8iacbnn"/><line x1="9" x2="15" y1="18.5" y2="18.5"/><circle class="hx-rxnbzw"/><circle class="m7thmobns"/><path class="s68dw8boa"/><line x1="11.5" x2="11.5" y1="6.5" y2="9.5"/></g>`,
		"fallback": "nodo:rooftop-tent",
	});
}

export default Component;
