import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mhsq3lldt.css';
import '../../css/e/ewkgh4rbu.css';
import '../../css/a/aqijxcd5r.css';
import '../../css/e/em1nz3bor.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mhsq3lldt"/><path class="ewkgh4rbu"/><path class="aqijxcd5r"/><path class="em1nz3bor"/></g>`,
		"fallback": "biskit:wineglass",
	});
}

export default Component;
