import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h5hdeyban.css';
import '../../css/y/yr2g1zpeh.css';
import '../../css/c/cm_whobuo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h5hdeyban"/><path class="yr2g1zpeh"/><path class="cm_whobuo"/></g>`,
		"fallback": "biskit:pause-circle",
	});
}

export default Component;
