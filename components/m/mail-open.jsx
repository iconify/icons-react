import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/itztl5z-m.css';
import '../../css/p/pw7r4acfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="itztl5z-m"/><path class="pw7r4acfx"/></g>`,
		"fallback": "nodo:mail-open",
	});
}

export default Component;
