import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h8co0ob8x.css';
import '../../css/z/z68giqbff.css';
import '../../css/q/qsuchst2z.css';
import '../../css/h/h1woqxkev.css';
import '../../css/i/im63zkbtw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h8co0ob8x"/><path class="z68giqbff"/><path class="qsuchst2z"/><path class="h1woqxkev"/><path class="im63zkbtw"/></g>`,
		"fallback": "biskit:satellite",
	});
}

export default Component;
