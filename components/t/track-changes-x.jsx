import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/badi6cbxt.css';
import '../../css/d/dmfwd0vcz.css';
import '../../css/r/rzpg6dbgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="badi6cbxt"/><path class="dmfwd0vcz"/><line x1="9.25" x2="11.25" y1="12.75" y2="14.75"/><path class="rzpg6dbgo"/></g>`,
		"fallback": "nodo:track-changes-x",
	});
}

export default Component;
