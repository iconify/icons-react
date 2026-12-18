import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/ha_gvac0t.css';
import '../../css/k/k9payvjmx.css';
import '../../css/u/ud0h2bbpm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ha_gvac0t"/><path class="k9payvjmx"/><path class="ud0h2bbpm"/></g>`,
		"fallback": "biskit:arrow-up-right-circle",
	});
}

export default Component;
