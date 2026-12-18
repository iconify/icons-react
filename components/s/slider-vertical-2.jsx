import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bq0ypf47a.css';
import '../../css/j/jlu6bb5vt.css';
import '../../css/l/l6tglk2jt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bq0ypf47a"/><path class="jlu6bb5vt"/><path class="l6tglk2jt"/></g>`,
		"fallback": "biskit:slider-vertical-2",
	});
}

export default Component;
