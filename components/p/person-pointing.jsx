import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zzmgo5b7f.css';
import '../../css/t/t4kwglc3m.css';
import '../../css/e/e7_dctbxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="zzmgo5b7f"/><path class="t4kwglc3m"/><rect class="e7_dctbxa"/></g>`,
		"fallback": "nodo:person-pointing",
	});
}

export default Component;
