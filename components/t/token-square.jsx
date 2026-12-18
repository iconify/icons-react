import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vtv5-0jlx.css';
import '../../css/z/zwl8szhkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vtv5-0jlx"/><path class="zwl8szhkw"/></g>`,
		"fallback": "biskit:token-square",
	});
}

export default Component;
