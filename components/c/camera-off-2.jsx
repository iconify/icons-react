import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u4qnnrb5s.css';
import '../../css/b/byajpt_sl.css';
import '../../css/r/rsrhfac5n.css';
import '../../css/k/k7o93czvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u4qnnrb5s"/><path class="byajpt_sl"/><path class="rsrhfac5n"/><path class="k7o93czvb"/></g>`,
		"fallback": "biskit:camera-off-2",
	});
}

export default Component;
