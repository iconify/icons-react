import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gwi1ib-7m.css';
import '../../css/g/gg8po-npf.css';
import '../../css/x/xh9oz2b9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gwi1ib-7m"/><line x1="4.5" x2="10.5" y1="17.5" y2="17.5"/><line x1="16.75" x2="16.75" y1="3" y2="5.5"/><line x1="13" x2="20.5" y1="5.5" y2="5.5"/><path class="gg8po-npf"/><path class="xh9oz2b9q"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:translate-off",
	});
}

export default Component;
