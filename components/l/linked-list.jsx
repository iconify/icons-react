import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fi78pia1f.css';
import '../../css/u/uksx14bhq.css';
import '../../css/f/fedkp9b5p.css';
import '../../css/s/s0-9nfbzs.css';
import '../../css/u/ukyjbcb7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="fi78pia1f"/><line x1="6.75" x2="6.75" y1="9" y2="15"/><circle class="uksx14bhq"/><line x1="8.25" x2="13.5" y1="12" y2="12"/><path class="fedkp9b5p"/><rect class="s0-9nfbzs"/><line x1="18.25" x2="18.25" y1="9" y2="15"/><circle class="ukyjbcb7j"/></g>`,
		"fallback": "nodo:linked-list",
	});
}

export default Component;
