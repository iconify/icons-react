import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kko8gzbgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kko8gzbgq"/><line x1="11.5" x2="11.5" y1="4" y2="10"/><line x1="6" x2="3" y1="5.5" y2="4"/><line x1="6" x2="3" y1="8.5" y2="10"/></g>`,
		"fallback": "nodo:barcode-scanner",
	});
}

export default Component;
