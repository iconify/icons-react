import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k0_u3wkgb.css';
import '../../css/z/zxx0megje.css';
import '../../css/g/gf17kbcgb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k0_u3wkgb"/><path class="zxx0megje"/><path class="gf17kbcgb"/></g>`,
		"fallback": "fmicon:search-favorite-2-twotone",
	});
}

export default Component;
