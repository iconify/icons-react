import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cuvj83_0k.css';
import '../../css/t/ts9lt6bnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cuvj83_0k"/><path class="ts9lt6bnb"/></g>`,
		"fallback": "biskit:nut",
	});
}

export default Component;
