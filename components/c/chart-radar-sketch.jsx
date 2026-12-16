import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/z2q1vhbwe.css';
import '../../css/u/u6jrgjbul.css';
import '../../css/l/l7v3uobdf.css';
import '../../css/s/s2j4s8a0a.css';
import '../../css/k/k2nb37__c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="z2q1vhbwe"/><path class="u6jrgjbul wm-k"/><path class="l7v3uobdf wm-a"/><path class="s2j4s8a0a wm-k"/><path class="k2nb37__c wm-a"/></g>`,
		"fallback": "withicons:chart-radar-sketch",
	});
}

export default Component;
