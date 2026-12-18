import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s30ssfb9a.css';
import '../../css/i/i_tzylb-a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s30ssfb9a"/><path class="i_tzylb-a"/></g>`,
		"fallback": "nodo:mountain",
	});
}

export default Component;
