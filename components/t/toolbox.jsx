import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cvwsklogt.css';
import '../../css/r/r3_42jbny.css';
import '../../css/m/muwv2bcow.css';
import '../../css/c/c6vpaccya.css';
import '../../css/s/s6hhn074e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cvwsklogt"/><path class="r3_42jbny"/><path class="muwv2bcow"/><path class="c6vpaccya"/><path class="s6hhn074e"/></g>`,
		"fallback": "biskit:toolbox",
	});
}

export default Component;
