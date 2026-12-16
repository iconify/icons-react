import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/oxbaltmyk.css';
import '../../css/c/ceamzemmv.css';
import '../../css/g/g2b3t_bnb.css';
import '../../css/p/px0l6g9ht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="oxbaltmyk wm-k"/><path class="ceamzemmv wm-a"/><path class="g2b3t_bnb wm-k"/><path class="px0l6g9ht wm-a"/></g>`,
		"fallback": "withicons:shrimp-sketch",
	});
}

export default Component;
