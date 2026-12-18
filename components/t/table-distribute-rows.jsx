import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qj-2ax_bq.css';
import '../../css/z/zcru9pbop.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qj-2ax_bq"/><line x1="9" x2="21" y1="9" y2="9"/><line x1="9" x2="21" y1="15" y2="15"/><line x1="5" x2="5" y1="3.5" y2="20.5"/><path class="zcru9pbop"/><line x1="3.5" x2="6.5" y1="9" y2="9"/><line x1="3.5" x2="6.5" y1="15" y2="15"/></g>`,
		"fallback": "nodo:table-distribute-rows",
	});
}

export default Component;
