import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/ha_gvac0t.css';
import '../../css/r/rgldz1bkv.css';
import '../../css/f/fsjw6h9am.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ha_gvac0t"/><path class="rgldz1bkv"/><path class="fsjw6h9am"/></g>`,
		"fallback": "biskit:arrow-right-circle",
	});
}

export default Component;
