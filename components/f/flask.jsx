import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c6azr1hrp.css';
import '../../css/a/a-q245b5i.css';
import '../../css/o/orpepqb6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c6azr1hrp"/><path class="a-q245b5i"/><path class="orpepqb6l"/></g>`,
		"fallback": "biskit:flask",
	});
}

export default Component;
