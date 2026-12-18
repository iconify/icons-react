import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e-n3tbcai.css';
import '../../css/p/pbt-lbf5t.css';
import '../../css/l/l4-xfachy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e-n3tbcai"/><path class="pbt-lbf5t"/><path class="l4-xfachy"/></g>`,
		"fallback": "biskit:superscript",
	});
}

export default Component;
