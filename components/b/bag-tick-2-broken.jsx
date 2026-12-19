import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pr1peabpl.css';
import '../../css/q/qit9yymje.css';
import '../../css/w/wp152kbxg.css';
import '../../css/w/w80iqq_wf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pr1peabpl"/><path class="qit9yymje"/><path class="wp152kbxg"/><path class="w80iqq_wf"/></g>`,
		"fallback": "fmicon:bag-tick-2-broken",
	});
}

export default Component;
