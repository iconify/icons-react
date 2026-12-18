import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i2o-nmbww.css';
import '../../css/r/rfiilfsmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="2.75" x2="21.25" y1="4.5" y2="4.5"/><path class="i2o-nmbww"/><circle class="rfiilfsmy"/></g>`,
		"fallback": "nodo:icicles",
	});
}

export default Component;
