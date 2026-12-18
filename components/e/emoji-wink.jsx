import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y4kyzcctb.css';
import '../../css/g/gj4xr2vpi.css';
import '../../css/b/b8jmti17m.css';
import '../../css/s/s_sf7wggx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y4kyzcctb"/><path class="gj4xr2vpi"/><path class="b8jmti17m"/><path class="s_sf7wggx"/></g>`,
		"fallback": "biskit:emoji-wink",
	});
}

export default Component;
