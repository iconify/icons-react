import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i2z-kkbdz.css';
import '../../css/u/ur1x-89cy.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i2z-kkbdz"/><path class="ur1x-89cy"/><path class="rytnqh4-o"/></g>`,
		"fallback": "biskit:image-ai",
	});
}

export default Component;
