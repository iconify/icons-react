import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/blnhj-b_e.css';
import '../../css/b/by6kz5_si.css';
import '../../css/c/c_nl65ghi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="blnhj-b_e"/><path class="by6kz5_si"/><path class="c_nl65ghi"/></g>`,
		"fallback": "biskit:medal-star",
	});
}

export default Component;
