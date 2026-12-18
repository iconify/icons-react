import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fdr14tbqa.css';
import '../../css/p/pcomsmx7d.css';
import '../../css/v/v8sy-w-8a.css';
import '../../css/p/pvbqfxbgg.css';
import '../../css/x/xjua6o_6o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="fdr14tbqa"/><rect class="pcomsmx7d"/><rect class="v8sy-w-8a"/><rect class="pvbqfxbgg"/><line x1="5.75" x2="18.25" y1="4.25" y2="4.25"/><line x1="5.75" x2="18.25" y1="19.75" y2="19.75"/><line x1="4.25" x2="4.25" y1="5.75" y2="18.25"/><line x1="19.75" x2="19.75" y1="5.75" y2="18.25"/><line x1="9" x2="15" y1="15" y2="9"/><path class="xjua6o_6o"/></g>`,
		"fallback": "nodo:transform",
	});
}

export default Component;
