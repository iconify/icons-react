import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nwk2fimle.css';
import '../../css/x/xnyngm9km.css';
import '../../css/u/uhpttnbqm.css';
import '../../css/t/thf67ybiu.css';
import '../../css/y/y8dos7b-p.css';
import '../../css/x/xqghj7bzt.css';
import '../../css/q/qpsasnbqu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nwk2fimle"/><rect class="xnyngm9km"/><path class="uhpttnbqm"/><circle class="thf67ybiu"/><circle class="y8dos7b-p"/><line x1="10" x2="14" y1="16" y2="16"/><circle class="xqghj7bzt"/><path class="qpsasnbqu"/></g>`,
		"fallback": "nodo:car-rental",
	});
}

export default Component;
