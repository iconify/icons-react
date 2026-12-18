import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vzj65qxjg.css';
import '../../css/y/yx-m5ccfb.css';
import '../../css/z/zmz0yw5aw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vzj65qxjg"/><path class="yx-m5ccfb"/><path class="zmz0yw5aw"/></g>`,
		"fallback": "biskit:cards-text",
	});
}

export default Component;
