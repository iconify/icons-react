import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/ah3sdzbsl.css';
import '../../css/d/dbdm61b5z.css';
import '../../css/c/cob27gc2h.css';
import '../../css/m/mqff_hhku.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ah3sdzbsl"/><path class="dbdm61b5z wm-a"/><path class="cob27gc2h wm-k"/><path class="mqff_hhku wm-a"/></g>`,
		"fallback": "withicons:badge-minus-sketch",
	});
}

export default Component;
