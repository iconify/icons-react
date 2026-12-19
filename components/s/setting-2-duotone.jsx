import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v976vqbai.css';
import '../../css/u/u3q2kh1ju.css';
import '../../css/w/wct289fmd.css';
import '../../css/n/nd1zz-byg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v976vqbai"/><path class="u3q2kh1ju"/></g><path class="wct289fmd"/><path class="nd1zz-byg"/></g>`,
		"fallback": "fmicon:setting-2-duotone",
	});
}

export default Component;
