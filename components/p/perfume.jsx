import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/brzuoob_u.css';
import '../../css/k/k5w2_1xfk.css';
import '../../css/y/yvadtrt1p.css';
import '../../css/r/rf47jeb_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="brzuoob_u"/><path class="k5w2_1xfk"/><rect class="yvadtrt1p"/><rect class="rf47jeb_w"/></g>`,
		"fallback": "nodo:perfume",
	});
}

export default Component;
