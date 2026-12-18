import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l62q7ybqr.css';
import '../../css/u/uvax-wkfz.css';
import '../../css/u/uwdftrb7y.css';
import '../../css/e/ez-537baw.css';
import '../../css/m/mfq459bty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l62q7ybqr"/><path class="uvax-wkfz"/><path class="uwdftrb7y"/><path class="ez-537baw"/><path class="mfq459bty"/></g>`,
		"fallback": "biskit:ethernet",
	});
}

export default Component;
