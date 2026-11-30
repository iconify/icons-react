import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wmddzzbkw.css';
import '../../css/n/nhb-ubc3a.css';
import '../../css/w/wxonuhb6d.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/o/oscfbdt-k.css';
import '../../css/b/b97zolbna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wmddzzbkw"/><path class="nhb-ubc3a"/><path class="wxonuhb6d"/><path class="sxs-rfblv"/><path class="oscfbdt-k"/><path class="b97zolbna"/></g>`,
		"fallback": "kineticons:radio-off",
	});
}

export default Component;
