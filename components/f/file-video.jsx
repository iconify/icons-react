import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/meys4t5_i.css';
import '../../css/l/le5x9_efg.css';
import '../../css/x/xjcrc87ow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="meys4t5_i"/><path class="le5x9_efg"/><path class="xjcrc87ow"/></g>`,
		"fallback": "biskit:file-video",
	});
}

export default Component;
