import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kxl1pfb8d.css';
import '../../css/u/uljqjfb6e.css';
import '../../css/o/o9nmx3ttz.css';
import '../../css/a/awk7flb8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="kxl1pfb8d"/><path class="uljqjfb6e"/><path class="o9nmx3ttz"/><path class="awk7flb8x"/></g>`,
		"fallback": "matita:expand",
	});
}

export default Component;
