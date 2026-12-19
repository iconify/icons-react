import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/il4crybxl.css';
import '../../css/j/j4ct5m05n.css';
import '../../css/k/k0_u3wkgb.css';
import '../../css/z/zxx0megje.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="il4crybxl"/><path class="j4ct5m05n"/><path class="k0_u3wkgb"/><path class="zxx0megje"/></g>`,
		"fallback": "fmicon:search-status-2-twotone",
	});
}

export default Component;
