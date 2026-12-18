import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/ha_gvac0t.css';
import '../../css/t/tzm0ebcag.css';
import '../../css/i/icu8s--qx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ha_gvac0t"/><path class="tzm0ebcag"/><path class="icu8s--qx"/></g>`,
		"fallback": "biskit:arrow-down-circle",
	});
}

export default Component;
