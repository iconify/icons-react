import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yfcf7rb0f.css';
import '../../css/f/fwyrihb-e.css';
import '../../css/d/dmt2y7bjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yfcf7rb0f"/><path class="fwyrihb-e"/><path class="dmt2y7bjw"/></g>`,
		"fallback": "biskit:fog",
	});
}

export default Component;
