import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/csiun_b0h.css';
import '../../css/n/nu_3a10ao.css';
import '../../css/y/yf070lbfi.css';
import '../../css/d/dx--1-buq.css';
import '../../css/g/gakyxe_kz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="csiun_b0h"/><path class="nu_3a10ao"/><path class="yf070lbfi"/><path class="dx--1-buq"/><path class="gakyxe_kz"/></g>`,
		"fallback": "matita:cloud-fog",
	});
}

export default Component;
