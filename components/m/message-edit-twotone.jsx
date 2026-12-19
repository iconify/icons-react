import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vx2-p1bjy.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/y/y3vwr7v-k.css';
import '../../css/y/y8yvklbid.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vx2-p1bjy"/><g class="fj-6xh4wb"><path class="y3vwr7v-k"/><path class="y8yvklbid"/></g></g>`,
		"fallback": "fmicon:message-edit-twotone",
	});
}

export default Component;
