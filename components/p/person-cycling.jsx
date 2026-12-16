import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/mgtp8qbxk.css';
import '../../css/r/r4excibro.css';
import '../../css/q/qabgn-bjt.css';
import '../../css/i/i4sj-m8ar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="mgtp8qbxk wm-shadow"/><path class="r4excibro wm-shadow"/><path class="qabgn-bjt"/><path class="i4sj-m8ar"/></g>`,
		"fallback": "withicons-brutal:person-cycling",
	});
}

export default Component;
