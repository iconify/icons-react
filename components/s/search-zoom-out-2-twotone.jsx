import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qx1u7lcno.css';
import '../../css/s/sch-0lb-w.css';
import '../../css/z/zxx0megje.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qx1u7lcno"/><path class="sch-0lb-w"/><path class="zxx0megje"/></g>`,
		"fallback": "fmicon:search-zoom-out-2-twotone",
	});
}

export default Component;
