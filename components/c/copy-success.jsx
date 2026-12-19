import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aqprzfb-x.css';
import '../../css/d/dpgjqcbcr.css';
import '../../css/t/twtcwdbwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aqprzfb-x"/><path class="dpgjqcbcr"/><path class="twtcwdbwm"/></g>`,
		"fallback": "fmicon:copy-success",
	});
}

export default Component;
