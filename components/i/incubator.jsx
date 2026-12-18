import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wkusl-8rj.css';
import '../../css/w/wrkgtbs0p.css';
import '../../css/e/ey2vg3b5l.css';
import '../../css/w/wp71vrb0k.css';
import '../../css/q/q8qxgjb3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wkusl-8rj"/><rect class="wrkgtbs0p"/><path class="ey2vg3b5l"/><circle class="wp71vrb0k"/><path class="q8qxgjb3n"/></g>`,
		"fallback": "nodo:incubator",
	});
}

export default Component;
