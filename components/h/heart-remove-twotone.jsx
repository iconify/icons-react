import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtgggzb5l.css';
import '../../css/e/e09loeswr.css';
import '../../css/j/js8f_3i6a.css';
import '../../css/a/ate350gsr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rtgggzb5l"/><path class="e09loeswr"/><path class="js8f_3i6a"/><path class="ate350gsr"/></g>`,
		"fallback": "fmicon:heart-remove-twotone",
	});
}

export default Component;
