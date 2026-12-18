import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vkc_kdb9m.css';
import '../../css/h/h14rmfb8m.css';
import '../../css/i/i-3jnjfcl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vkc_kdb9m"/><path class="h14rmfb8m"/><path class="i-3jnjfcl"/></g>`,
		"fallback": "biskit:transaction-add",
	});
}

export default Component;
