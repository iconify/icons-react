import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ezjn6cbvy.css';
import '../../css/a/awrphub5i.css';
import '../../css/y/yu1df4bku.css';
import '../../css/x/xxwi-grwi.css';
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
		"content": `<g class="dt0cm9dhy"><path class="ezjn6cbvy"/><path class="awrphub5i"/><path class="yu1df4bku"/><path class="xxwi-grwi"/><path class="kk51i4_oo"/><path class="iq56ut7oh"/></g>`,
		"fallback": "kineticons:user-edit-filled",
	});
}

export default Component;
