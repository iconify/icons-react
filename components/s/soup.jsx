import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/mrbyyx6jt.css';
import '../../css/o/o3ju4jbro.css';
import '../../css/l/l0m-zvbmm.css';
import '../../css/h/hsklo-bqi.css';
import '../../css/c/c7ih5tbce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="mrbyyx6jt"/><path class="o3ju4jbro"/><path class="l0m-zvbmm"/><path class="hsklo-bqi"/><path class="c7ih5tbce"/></g>`,
		"fallback": "matita:soup",
	});
}

export default Component;
