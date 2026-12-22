import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/tlml-zb4o.css';
import '../../css/t/t4iqx8sll.css';
import '../../css/u/u39enucqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="tlml-zb4o"/><path class="t4iqx8sll"/><path class="u39enucqi"/></g>`,
		"fallback": "matita:filter-x",
	});
}

export default Component;
