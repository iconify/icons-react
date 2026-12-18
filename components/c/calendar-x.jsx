import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y12pqvh5c.css';
import '../../css/l/lywhrp4mm.css';
import '../../css/s/sdfjzjc5l.css';
import '../../css/r/r22fadzjb.css';
import '../../css/b/b4puekbox.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="y12pqvh5c"/><path class="lywhrp4mm"/><path class="sdfjzjc5l"/><path class="r22fadzjb"/><path class="b4puekbox"/></g>`,
		"fallback": "kubai-line:calendar-x",
	});
}

export default Component;
