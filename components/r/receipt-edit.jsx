import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vsa-qmwju.css';
import '../../css/t/t-007b-3c.css';
import '../../css/n/nuft6k_mb.css';
import '../../css/h/ht91k4b9z.css';
import '../../css/p/pwrws--sl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vsa-qmwju"/><path class="t-007b-3c"/><path class="nuft6k_mb"/><path class="ht91k4b9z"/><path class="pwrws--sl"/></g>`,
		"fallback": "fmicon:receipt-edit",
	});
}

export default Component;
