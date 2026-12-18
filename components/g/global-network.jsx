import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t88z8mbby.css';
import '../../css/p/pw26zbb4d.css';
import '../../css/j/j1-unv-pk.css';
import '../../css/p/pzvjl1v9w.css';
import '../../css/q/qfldkfbkh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="t88z8mbby"/><circle class="pw26zbb4d"/><circle class="j1-unv-pk"/><circle class="pzvjl1v9w"/><path class="qfldkfbkh"/></g>`,
		"fallback": "nodo:global-network",
	});
}

export default Component;
