import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/hlhg6ac2r.css';
import '../../css/u/u4twdqb2o.css';
import '../../css/n/nl6ie6bcv.css';
import '../../css/m/mco6etbgt.css';
import '../../css/j/jh6-50art.css';
import '../../css/o/o48w6yoru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="hlhg6ac2r wm-shadow"/><path class="u4twdqb2o"/><path class="nl6ie6bcv"/><path class="mco6etbgt"/><path class="jh6-50art"/><path class="o48w6yoru"/></g>`,
		"fallback": "withicons-retro:smartphone-lock",
	});
}

export default Component;
