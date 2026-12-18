import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e5v3e4b4n.css';
import '../../css/u/ukbr30wne.css';
import '../../css/p/p6wrr3byh.css';
import '../../css/b/beekrim6l.css';
import '../../css/z/zmhvp7uno.css';
import '../../css/j/jqm6qzgdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e5v3e4b4n"/><path class="ukbr30wne"/><path class="p6wrr3byh"/><path class="beekrim6l"/><path class="zmhvp7uno"/><path class="jqm6qzgdy"/></g>`,
		"fallback": "biskit:git-compare-2",
	});
}

export default Component;
