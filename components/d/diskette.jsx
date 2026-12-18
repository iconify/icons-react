import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kxwwyqa6e.css';
import '../../css/g/gsh-v8b3h.css';
import '../../css/o/om1h6gbjj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kxwwyqa6e"/><path class="gsh-v8b3h"/><path class="om1h6gbjj"/></g>`,
		"fallback": "biskit:diskette",
	});
}

export default Component;
