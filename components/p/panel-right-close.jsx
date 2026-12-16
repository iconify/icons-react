import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hu7aizyag.css';
import '../../css/i/idi_btb3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hu7aizyag"/><path class="idi_btb3v"/></g>`,
		"fallback": "hugeicons:panel-right-close",
	});
}

export default Component;
