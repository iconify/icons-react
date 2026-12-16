import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fk3tqbems.css';
import '../../css/o/oy0vnab4e.css';
import '../../css/s/syf9s9bem.css';
import '../../css/x/xgc3ngqoz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="fk3tqbems"/><path class="oy0vnab4e wm-a"/><path class="syf9s9bem wm-k"/><path class="wm-a xgc3ngqoz"/></g>`,
		"fallback": "withicons:bring-to-front-sketch",
	});
}

export default Component;
