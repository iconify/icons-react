import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/chqmcgefu.css';
import '../../css/m/m2_icgdmd.css';
import '../../css/c/cleeembtk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="chqmcgefu"/><path class="m2_icgdmd"/><path class="cleeembtk"/></g>`,
		"fallback": "biskit:wallet",
	});
}

export default Component;
