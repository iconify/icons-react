import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-aniil2e.css';
import '../../css/u/u8m1gc03m.css';
import '../../css/h/hbsoigg5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-aniil2e"/><rect class="u8m1gc03m"/><path class="hbsoigg5f"/></g>`,
		"fallback": "nodo:lockdown",
	});
}

export default Component;
