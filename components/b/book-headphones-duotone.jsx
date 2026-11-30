import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oaqm0ub5a.css';
import '../../css/o/ot8yzyb7e.css';
import '../../css/s/sgy0oab2v.css';
import '../../css/i/iglvfzb0e.css';
import '../../css/c/cumfr-bgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oaqm0ub5a"/><path class="ot8yzyb7e"/><path class="sgy0oab2v"/><path class="iglvfzb0e"/><path class="cumfr-bgm"/></g>`,
		"fallback": "kineticons:book-headphones-duotone",
	});
}

export default Component;
