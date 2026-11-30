import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gjbbt6byx.css';
import '../../css/s/sfqqejbzg.css';
import '../../css/c/ciz_jybrh.css';
import '../../css/j/jm23gtdgm.css';
import '../../css/w/w55uj42bn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gjbbt6byx"/><path class="sfqqejbzg"/><path class="ciz_jybrh"/><path class="jm23gtdgm"/><path class="w55uj42bn"/></g>`,
		"fallback": "kineticons:hamburger-duotone",
	});
}

export default Component;
