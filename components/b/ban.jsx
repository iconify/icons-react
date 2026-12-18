import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fojmngbsm.css';
import '../../css/b/brdu-e87s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fojmngbsm"/><path class="brdu-e87s"/></g>`,
		"fallback": "biskit:ban",
	});
}

export default Component;
