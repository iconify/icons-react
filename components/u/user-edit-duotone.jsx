import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o5hyjfs7o.css';
import '../../css/y/yu1df4bku.css';
import '../../css/k/kk51i4_oo.css';
import '../../css/i/iq56ut7oh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o5hyjfs7o"/><path class="yu1df4bku"/><path class="kk51i4_oo"/><path class="iq56ut7oh"/><path class="yu1df4bku"/><path class="kk51i4_oo"/></g>`,
		"fallback": "kineticons:user-edit-duotone",
	});
}

export default Component;
