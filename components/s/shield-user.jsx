import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rgxg_pbzj.css';
import '../../css/y/yiytd_sbn.css';
import '../../css/k/kx4eibc-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="rgxg_pbzj"/><path class="yiytd_sbn"/><path class="kx4eibc-x"/></g>`,
		"fallback": "biskit:shield-user",
	});
}

export default Component;
