import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/ha_gvac0t.css';
import '../../css/o/oc256ggcz.css';
import '../../css/b/b-0m2qb2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ha_gvac0t"/><path class="oc256ggcz"/><path class="b-0m2qb2p"/></g>`,
		"fallback": "biskit:arrow-up-circle",
	});
}

export default Component;
