import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oaqm0ub5a.css';
import '../../css/b/b58isb55w.css';
import '../../css/n/nj9g-accq.css';
import '../../css/o/ot8yzyb7e.css';
import '../../css/x/xh5uggbtn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oaqm0ub5a"/><path class="b58isb55w"/><path class="nj9g-accq"/><path class="ot8yzyb7e"/><path class="xh5uggbtn"/></g>`,
		"fallback": "kineticons:book-audio-duotone",
	});
}

export default Component;
