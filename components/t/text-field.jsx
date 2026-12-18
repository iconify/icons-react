import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/frha16b0g.css';
import '../../css/p/pfl-umbdx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="frha16b0g"/><path class="pfl-umbdx"/></g>`,
		"fallback": "biskit:text-field",
	});
}

export default Component;
