import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/ujez7nbam.css';
import '../../css/b/brbundbdm.css';
import '../../css/i/is63x-bjx.css';
import '../../css/m/mx-c9klpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ujez7nbam"/><path class="brbundbdm wm-k"/><path class="is63x-bjx wm-k"/><path class="mx-c9klpe wm-a"/></g>`,
		"fallback": "withicons:piano-sketch",
	});
}

export default Component;
