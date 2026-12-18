import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t4v88cc0u.css';
import '../../css/s/s91ytm1_b.css';
import '../../css/v/vwjrfbc_w.css';
import '../../css/v/vq1hx4tul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="t4v88cc0u"/><circle class="s91ytm1_b"/><circle class="vwjrfbc_w"/><rect class="vq1hx4tul"/></g>`,
		"fallback": "nodo:inflight-meal",
	});
}

export default Component;
