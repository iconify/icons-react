import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wkiam2byd.css';
import '../../css/l/lzto0n_nf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wkiam2byd"/><line x1="8.5" x2="15.5" y1="5.5" y2="5.5"/><line x1="5.5" x2="18.5" y1="18.5" y2="18.5"/><line x1="3.75" x2="17.5" y1="12" y2="12"/><path class="lzto0n_nf"/></g>`,
		"fallback": "nodo:car-jack",
	});
}

export default Component;
