import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rd53s17yc.css';
import '../../css/m/mhuyvwsfb.css';
import '../../css/f/fi_8f_r8d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rd53s17yc"/><path class="mhuyvwsfb"/><path class="fi_8f_r8d"/></g>`,
		"fallback": "biskit:sailboat",
	});
}

export default Component;
