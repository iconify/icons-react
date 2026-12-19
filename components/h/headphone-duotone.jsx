import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/p1plwcsgm.css';
import '../../css/q/qs259nb6u.css';
import '../../css/c/c-6pe8beo.css';
import '../../css/h/hb-egpd8l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="p1plwcsgm"/><path class="qs259nb6u"/><path class="c-6pe8beo"/></g><path class="hb-egpd8l"/></g>`,
		"fallback": "fmicon:headphone-duotone",
	});
}

export default Component;
