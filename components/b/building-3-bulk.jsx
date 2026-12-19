import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l1_50achg.css';
import '../../css/b/bl82bnbfl.css';
import '../../css/k/kqhyp3bmw.css';
import '../../css/j/jfhgldmgb.css';
import '../../css/e/e1fytibyp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l1_50achg"/><path class="bl82bnbfl"/><path class="kqhyp3bmw"/><path class="jfhgldmgb"/><path class="e1fytibyp"/></g>`,
		"fallback": "fmicon:building-3-bulk",
	});
}

export default Component;
