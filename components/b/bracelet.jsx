import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/virgipd1f.css';
import '../../css/o/o71mw6bwf.css';
import '../../css/n/ndzkabchz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="virgipd1f"/><path class="o71mw6bwf"/><line x1="12" x2="12" y1="14.5" y2="15.75"/><path class="ndzkabchz"/></g>`,
		"fallback": "nodo:bracelet",
	});
}

export default Component;
