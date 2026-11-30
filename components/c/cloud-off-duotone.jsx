import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ul8wf14gg.css';
import '../../css/m/m_18o5_yr.css';
import '../../css/y/ypcej1qzu.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ul8wf14gg"/><path class="m_18o5_yr"/><path class="ypcej1qzu"/><path class="sxs-rfblv"/></g>`,
		"fallback": "kineticons:cloud-off-duotone",
	});
}

export default Component;
