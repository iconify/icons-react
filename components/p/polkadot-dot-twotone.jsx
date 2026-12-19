import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/au1ddn18j.css';
import '../../css/q/qe-z6v67k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="au1ddn18j"/><path class="qe-z6v67k"/></g>`,
		"fallback": "fmicon:polkadot-dot-twotone",
	});
}

export default Component;
