import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d68webx-i.css';
import '../../css/a/ai7hpfbev.css';
import '../../css/u/uqagd5bxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="d68webx-i"/><path class="ai7hpfbev"/><path class="uqagd5bxf"/></g>`,
		"fallback": "biskit:tablet-2",
	});
}

export default Component;
