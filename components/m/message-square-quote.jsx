import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/w/wlhhizb-a.css';
import '../../css/j/jbb3wybwz.css';
import '../../css/d/d34o61bpd.css';
import '../../css/d/dcazr6m9p.css';
import '../../css/i/i_jo63g9s.css';
import '../../css/e/ehhoekb2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="wlhhizb-a wm-shadow"/><path class="jbb3wybwz"/><path class="d34o61bpd"/><path class="dcazr6m9p"/><path class="i_jo63g9s wm-shine"/><path class="ehhoekb2m wm-deco"/></g>`,
		"fallback": "withicons-sticker:message-square-quote",
	});
}

export default Component;
