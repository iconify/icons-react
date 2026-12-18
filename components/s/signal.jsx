import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nj2ferbcr.css';
import '../../css/i/iva11tb-y.css';
import '../../css/i/i218kyb6b.css';
import '../../css/r/r8yhfabfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nj2ferbcr"/><path class="iva11tb-y"/><path class="i218kyb6b"/><path class="r8yhfabfu"/></g>`,
		"fallback": "biskit:signal",
	});
}

export default Component;
