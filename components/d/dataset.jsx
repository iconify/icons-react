import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uc_wtxmyc.css';
import '../../css/q/qx1wfik7a.css';
import '../../css/p/pl8f25-nx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uc_wtxmyc"/><path class="qx1wfik7a"/><path class="pl8f25-nx"/></g>`,
		"fallback": "nodo:dataset",
	});
}

export default Component;
