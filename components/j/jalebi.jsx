import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/t/tss30l7wy.css';
import '../../css/z/z76xnbbbg.css';
import '../../css/r/rxrg1bccm.css';
import '../../css/w/wb3f-ob_e.css';
import '../../css/m/m87bhr7ev.css';
import '../../css/v/v0b117v9k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="tss30l7wy wm-shadow"/><path class="wm-shadow z76xnbbbg"/><path class="rxrg1bccm wm-shadow"/><path class="wb3f-ob_e wm-k"/><path class="m87bhr7ev wm-k"/><path class="v0b117v9k wm-shine"/></g>`,
		"fallback": "withicons-brutal:jalebi",
	});
}

export default Component;
