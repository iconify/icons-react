import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/z_6n1gbbr.css';
import '../../css/y/yrb0e4b-m.css';
import '../../css/y/ydyzeizrx.css';
import '../../css/d/d5jkyab6l.css';
import '../../css/z/z0vvzrvce.css';
import '../../css/f/fz9fhs0-k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="z_6n1gbbr"/><path class="yrb0e4b-m"/><path class="ydyzeizrx"/></g><path class="d5jkyab6l"/><path class="z0vvzrvce"/><path class="fz9fhs0-k"/></g>`,
		"fallback": "fmicon:received-duotone",
	});
}

export default Component;
