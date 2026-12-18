import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f0ks-97wp.css';
import '../../css/l/lf09ndbhi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f0ks-97wp"/><path class="lf09ndbhi"/></g>`,
		"fallback": "biskit:refresh-right",
	});
}

export default Component;
