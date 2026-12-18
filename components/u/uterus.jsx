import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yf_4enbbn.css';
import '../../css/y/y2w0_hbmh.css';
import '../../css/x/xzbk_7bof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yf_4enbbn"/><circle class="y2w0_hbmh"/><circle class="xzbk_7bof"/></g>`,
		"fallback": "nodo:uterus",
	});
}

export default Component;
