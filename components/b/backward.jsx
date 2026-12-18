import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pr7u59cax.css';
import '../../css/c/cdhdn4b0a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pr7u59cax"/><path class="cdhdn4b0a"/></g>`,
		"fallback": "biskit:backward",
	});
}

export default Component;
