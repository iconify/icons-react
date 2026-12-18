import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-mmyxb2y.css';
import '../../css/p/ptjc06t-j.css';
import '../../css/l/lsjvy6ogz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b-mmyxb2y"/><path class="ptjc06t-j"/><path class="lsjvy6ogz"/></g>`,
		"fallback": "biskit:folder-lock",
	});
}

export default Component;
