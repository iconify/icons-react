import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vkype40tt.css';
import '../../css/h/h8e7d4vcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vkype40tt"/><path class="h8e7d4vcp"/></g>`,
		"fallback": "biskit:row-vertical",
	});
}

export default Component;
