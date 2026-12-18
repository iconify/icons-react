import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zuwzwyzkp.css';
import '../../css/u/um2bg0_gq.css';
import '../../css/h/hqhk4gnnn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zuwzwyzkp"/><path class="um2bg0_gq"/><path class="hqhk4gnnn"/></g>`,
		"fallback": "biskit:folder-add",
	});
}

export default Component;
