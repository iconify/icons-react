import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eh0gclb6x.css';
import '../../css/j/jg0utywme.css';
import '../../css/v/v3yjiaczz.css';
import '../../css/h/h91ih1xvj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="eh0gclb6x"/><path class="jg0utywme"/><path class="v3yjiaczz"/><path class="h91ih1xvj"/></g>`,
		"fallback": "fmicon:maximize-5-outline",
	});
}

export default Component;
