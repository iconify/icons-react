import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/ht7nx1vko.css';
import '../../css/q/qg17awxue.css';
import '../../css/h/h1l4cqbga.css';
import '../../css/l/lblusdbtd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ht7nx1vko"/><path class="qg17awxue wm-a"/><path class="h1l4cqbga wm-k"/><path class="lblusdbtd wm-a"/></g>`,
		"fallback": "withicons:send-to-back-sketch",
	});
}

export default Component;
