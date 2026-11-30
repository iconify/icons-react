import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/s/skzpazofm.css';
import '../../css/v/v11ewjbes.css';
import '../../css/j/jvagqbjyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="n1xnc4fyw"/><path class="skzpazofm"/><path class="v11ewjbes"/><path class="jvagqbjyq"/></g>`,
		"fallback": "kineticons:circle-percent-duotone",
	});
}

export default Component;
