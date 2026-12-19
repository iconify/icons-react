import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/w_vrswb6g.css';
import '../../css/r/rp5mo95us.css';
import '../../css/z/z-k9xkoty.css';
import '../../css/a/av2w3nbrx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="w_vrswb6g"/><path class="rp5mo95us"/><path class="z-k9xkoty"/><path class="av2w3nbrx"/></g>`,
		"fallback": "fmicon:educare-ekt",
	});
}

export default Component;
