import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c9f_s7bqt.css';
import '../../css/u/uw5rj4_9x.css';
import '../../css/u/uy5h9v1dx.css';
import '../../css/u/ud7p39bfd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c9f_s7bqt"/><path class="uw5rj4_9x"/><path class="uy5h9v1dx"/><path class="ud7p39bfd"/></g>`,
		"fallback": "biskit:bridge",
	});
}

export default Component;
