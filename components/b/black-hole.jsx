import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ie50qbcyb.css';
import '../../css/l/lm42tabtx.css';
import '../../css/f/fkiylrbun.css';
import '../../css/l/l8zb_ebir.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ie50qbcyb"/><path class="lm42tabtx"/><path class="fkiylrbun"/><path class="l8zb_ebir"/></g>`,
		"fallback": "nodo:black-hole",
	});
}

export default Component;
