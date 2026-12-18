import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t3v316bct.css';
import '../../css/k/k2dk-ccgu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t3v316bct"/><line x1="8.5" x2="8.5" y1="10.5" y2="14"/><line x1="8.5" x2="13" y1="10.5" y2="10.5"/><path class="k2dk-ccgu"/><line x1="17.25" x2="17.25" y1="7.5" y2="4.5"/></g>`,
		"fallback": "nodo:cargo-ship",
	});
}

export default Component;
