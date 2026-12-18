import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/oeyx94byt.css';
import '../../css/z/zv62064xv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="oeyx94byt"/><path class="zv62064xv"/></g>`,
		"fallback": "biskit:diamond",
	});
}

export default Component;
