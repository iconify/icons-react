import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r_vyrk26w.css';
import '../../css/p/poon4kb7l.css';
import '../../css/z/z0u86bbfz.css';
import '../../css/y/y54tcm3oy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r_vyrk26w"/><path class="poon4kb7l"/><path class="z0u86bbfz"/><path class="y54tcm3oy"/></g>`,
		"fallback": "biskit:language",
	});
}

export default Component;
