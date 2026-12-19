import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pfvibl_fy.css';
import '../../css/l/li3wkdi3p.css';
import '../../css/k/k-8309blu.css';
import '../../css/q/qgwaaqqva.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pfvibl_fy"/><path class="li3wkdi3p"/><path class="k-8309blu"/><path class="qgwaaqqva"/></g>`,
		"fallback": "fmicon:wallet-3-twotone",
	});
}

export default Component;
