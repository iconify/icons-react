import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g92yiccfo.css';
import '../../css/e/eda-zfb6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="g92yiccfo"/><line x1="5.1" x2="18.9" y1="8" y2="8"/><line x1="3.9" x2="20.1" y1="11" y2="11"/><path class="eda-zfb6k"/><line x1="8" x2="10" y1="13.25" y2="13.25"/><line x1="14" x2="16" y1="13.25" y2="13.25"/></g>`,
		"fallback": "nodo:burglar",
	});
}

export default Component;
