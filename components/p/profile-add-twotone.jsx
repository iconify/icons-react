import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/h/hyf70nbdk.css';
import '../../css/j/j4xod9b6y.css';
import '../../css/r/rdoo6ab_k.css';
import '../../css/n/nowwtabic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="hyf70nbdk"/><path class="j4xod9b6y"/></g><path class="rdoo6ab_k"/><path class="nowwtabic"/></g>`,
		"fallback": "fmicon:profile-add-twotone",
	});
}

export default Component;
