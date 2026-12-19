import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/klpatrehb.css';
import '../../css/d/dj64xac9x.css';
import '../../css/b/b8ioimb7s.css';
import '../../css/o/omhkghwpi.css';
import '../../css/u/uikyf9nte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="klpatrehb"/><path class="dj64xac9x"/><path class="b8ioimb7s"/><path class="omhkghwpi"/><path class="uikyf9nte"/></g>`,
		"fallback": "fmicon:receipt-2",
	});
}

export default Component;
