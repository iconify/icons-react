import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xc79hyepk.css';
import '../../css/e/ez__-jb1z.css';
import '../../css/b/bogdjh21k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xc79hyepk"/><path class="ez__-jb1z"/><path class="bogdjh21k"/></g>`,
		"fallback": "biskit:mirror",
	});
}

export default Component;
