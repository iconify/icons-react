import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ia_i50bof.css';
import '../../css/z/zb9i9ebah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ia_i50bof"/><path class="zb9i9ebah"/></g>`,
		"fallback": "siunta:card-return",
	});
}

export default Component;
