import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/at67n8c8z.css';
import '../../css/z/zzxr7ebxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="at67n8c8z"/><path class="zzxr7ebxf"/></g>`,
		"fallback": "siunta:price-tag-plus",
	});
}

export default Component;
