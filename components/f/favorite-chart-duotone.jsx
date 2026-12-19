import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/aocbkebwz.css';
import '../../css/c/c7dyvgcfl.css';
import '../../css/w/wef09x2se.css';
import '../../css/q/querl4joh.css';
import '../../css/x/xt1z7cbkg.css';
import '../../css/u/uqnj681ao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="aocbkebwz"/><path class="c7dyvgcfl"/><path clip-rule="evenodd" class="wef09x2se"/></g><path class="querl4joh"/><path class="xt1z7cbkg"/><path class="uqnj681ao"/></g>`,
		"fallback": "fmicon:favorite-chart-duotone",
	});
}

export default Component;
