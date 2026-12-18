import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qiuqyrbol.css';
import '../../css/s/smz5vbuol.css';
import '../../css/n/nw9n6fi_j.css';
import '../../css/m/ml4bsv86u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qiuqyrbol"/><path class="smz5vbuol"/><path class="nw9n6fi_j"/><path class="ml4bsv86u"/></g>`,
		"fallback": "biskit:suitcase",
	});
}

export default Component;
