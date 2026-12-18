import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/skt8xiv2c.css';
import '../../css/n/ntbi4_blj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="skt8xiv2c"/><path class="ntbi4_blj"/><line x1="10" x2="13.25" y1="10.5" y2="14.25"/><line x1="13.25" x2="10.25" y1="10.75" y2="14"/><line x1="7.75" x2="11.25" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:prescription",
	});
}

export default Component;
