import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rgwlzie0l.css';
import '../../css/a/aonx9cckk.css';
import '../../css/n/npb7lyb3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rgwlzie0l"/><path class="aonx9cckk"/><path class="npb7lyb3d"/></g>`,
		"fallback": "biskit:apple",
	});
}

export default Component;
