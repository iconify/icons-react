import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tipv09ign.css';
import '../../css/i/ieax75b0p.css';
import '../../css/y/ymsjmsb1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tipv09ign"/><path class="ieax75b0p"/><path class="ymsjmsb1j"/></g>`,
		"fallback": "iconaut:list-filter-plus",
	});
}

export default Component;
