import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z23_2negf.css';
import '../../css/v/vbh06ob2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z23_2negf"/><path class="vbh06ob2f"/></g>`,
		"fallback": "biskit:brackets-square",
	});
}

export default Component;
