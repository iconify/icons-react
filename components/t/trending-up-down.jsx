import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bj89-etmm.css';
import '../../css/h/hv2xabn4x.css';
import '../../css/z/z96z3piry.css';
import '../../css/c/c-ryb9b-g.css';
import '../../css/k/kz-m45b2b.css';
import '../../css/x/xjpa1bc6m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="bj89-etmm wm-k"/><path class="hv2xabn4x wm-k"/><path class="wm-k z96z3piry"/><path class="c-ryb9b-g wm-a"/><path class="kz-m45b2b wm-a"/><path class="wm-a xjpa1bc6m"/></g>`,
		"fallback": "withicons-anime:trending-up-down",
	});
}

export default Component;
