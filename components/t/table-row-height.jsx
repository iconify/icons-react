import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qj-2ax_bq.css';
import '../../css/n/n27olmbsd.css';
import '../../css/i/ir6zbobvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qj-2ax_bq"/><line x1="15" x2="15" y1="3" y2="21"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="5" x2="5" y1="9.5" y2="5.5"/><path class="n27olmbsd"/><line x1="5" x2="5" y1="14.5" y2="18.5"/><path class="ir6zbobvs"/></g>`,
		"fallback": "nodo:table-row-height",
	});
}

export default Component;
