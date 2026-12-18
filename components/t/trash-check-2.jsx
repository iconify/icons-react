import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/yh7x2732m.css';
import '../../css/l/llyia4bme.css';
import '../../css/c/cf6nwrrdg.css';
import '../../css/i/irxfvxhct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="yh7x2732m"/><path class="llyia4bme"/><path class="cf6nwrrdg"/><path class="irxfvxhct"/></g>`,
		"fallback": "biskit:trash-check-2",
	});
}

export default Component;
