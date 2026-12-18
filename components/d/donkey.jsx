import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u5zo9qb_h.css';
import '../../css/r/rgzya-b8n.css';
import '../../css/s/s8qtihbhj.css';
import '../../css/s/s6eb0i0cy.css';
import '../../css/i/i0b8f6k6f.css';
import '../../css/z/ze-7tobtt.css';
import '../../css/b/bpnpvac6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u5zo9qb_h"/><path class="rgzya-b8n"/><circle class="s8qtihbhj"/><circle class="s6eb0i0cy"/><path class="i0b8f6k6f"/><circle class="ze-7tobtt"/><circle class="bpnpvac6w"/></g>`,
		"fallback": "nodo:donkey",
	});
}

export default Component;
