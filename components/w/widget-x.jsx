import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x1xfko8kv.css';
import '../../css/u/u4cs4r38f.css';
import '../../css/c/co4nlbwcq.css';
import '../../css/r/rzpg6dbgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="x1xfko8kv"/><path class="u4cs4r38f"/><rect class="co4nlbwcq"/><path class="rzpg6dbgo"/></g>`,
		"fallback": "nodo:widget-x",
	});
}

export default Component;
