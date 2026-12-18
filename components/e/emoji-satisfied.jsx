import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y4kyzcctb.css';
import '../../css/b/b8jmti17m.css';
import '../../css/s/s_sf7wggx.css';
import '../../css/k/k0qa2ubuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y4kyzcctb"/><path class="b8jmti17m"/><path class="s_sf7wggx"/><path class="k0qa2ubuu"/></g>`,
		"fallback": "biskit:emoji-satisfied",
	});
}

export default Component;
