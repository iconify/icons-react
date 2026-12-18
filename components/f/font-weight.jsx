import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/etlr2dy8f.css';
import '../../css/a/adxoe-b9z.css';
import '../../css/a/aoid8kb0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="etlr2dy8f"/><line x1="4.25" x2="8.75" y1="15" y2="15"/><path class="adxoe-b9z"/><path class="aoid8kb0w"/></g>`,
		"fallback": "nodo:font-weight",
	});
}

export default Component;
