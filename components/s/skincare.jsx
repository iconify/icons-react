import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p3_s9bbsq.css';
import '../../css/b/b7zcpkbvu.css';
import '../../css/s/s9yqkobhu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="p3_s9bbsq"/><path class="b7zcpkbvu"/><path class="s9yqkobhu"/></g>`,
		"fallback": "nodo:skincare",
	});
}

export default Component;
