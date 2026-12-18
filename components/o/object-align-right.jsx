import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xmoi9_uye.css';
import '../../css/z/z31le5brx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="20.5" x2="20.5" y1="3" y2="21"/><rect class="xmoi9_uye"/><rect class="z31le5brx"/></g>`,
		"fallback": "nodo:object-align-right",
	});
}

export default Component;
