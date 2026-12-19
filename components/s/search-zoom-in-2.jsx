import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vgw7i4e_t.css';
import '../../css/l/lqzg-ibyr.css';
import '../../css/s/sch-0lb-w.css';
import '../../css/g/gj5j6cbpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vgw7i4e_t"/><path class="lqzg-ibyr"/><path class="sch-0lb-w"/><path class="gj5j6cbpo"/></g>`,
		"fallback": "fmicon:search-zoom-in-2",
	});
}

export default Component;
