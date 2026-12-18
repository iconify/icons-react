import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x1xfko8kv.css';
import '../../css/n/ngb1ugrdl.css';
import '../../css/c/co4nlbwcq.css';
import '../../css/d/dojhfv18t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="x1xfko8kv"/><rect class="ngb1ugrdl"/><rect class="co4nlbwcq"/><rect class="dojhfv18t"/></g>`,
		"fallback": "nodo:view-grid",
	});
}

export default Component;
