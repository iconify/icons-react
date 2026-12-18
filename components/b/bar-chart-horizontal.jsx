import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wddo69jvi.css';
import '../../css/y/yh5-mfcgr.css';
import '../../css/y/ys2oopj5k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wddo69jvi"/><path class="yh5-mfcgr"/><path class="ys2oopj5k"/></g>`,
		"fallback": "biskit:bar-chart-horizontal",
	});
}

export default Component;
