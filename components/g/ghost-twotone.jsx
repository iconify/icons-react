import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zgib97-et.css';
import '../../css/a/ad2acjs6h.css';
import '../../css/j/ji6rs68gc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zgib97-et"/><path class="ad2acjs6h"/><path class="ji6rs68gc"/></g>`,
		"fallback": "fmicon:ghost-twotone",
	});
}

export default Component;
