import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ijfke2bwc.css';
import '../../css/z/zgfe8yb_f.css';
import '../../css/u/u24w329eu.css';
import '../../css/r/rqhhvkj5p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ijfke2bwc"/><path class="zgfe8yb_f"/><path class="u24w329eu"/><path class="rqhhvkj5p"/></g>`,
		"fallback": "biskit:quote",
	});
}

export default Component;
