import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/krn78tcid.css';
import '../../css/e/ezb077y9h.css';
import '../../css/i/is5znjiqz.css';
import '../../css/o/ovrhtybcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="krn78tcid"/><path class="ezb077y9h"/><path class="is5znjiqz"/><path class="ovrhtybcd"/></g>`,
		"fallback": "biskit:maximize-3",
	});
}

export default Component;
