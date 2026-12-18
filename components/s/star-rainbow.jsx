import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zrm9urbxm.css';
import '../../css/s/sbijhycjt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zrm9urbxm"/><path class="sbijhycjt"/></g>`,
		"fallback": "biskit:star-rainbow",
	});
}

export default Component;
