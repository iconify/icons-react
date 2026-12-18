import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/ml4qd000w.css';
import '../../css/b/bm7ni20xx.css';
import '../../css/z/ztbnknn-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ml4qd000w"/><path class="bm7ni20xx"/><path class="ztbnknn-s"/></g>`,
		"fallback": "nodo:database-search",
	});
}

export default Component;
