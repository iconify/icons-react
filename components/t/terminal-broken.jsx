import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bxj15ctol.css';
import '../../css/o/o52lmfbzi.css';
import '../../css/j/jjep318ie.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path pathLength="100" class="bxj15ctol"/><path class="o52lmfbzi"/><path class="jjep318ie"/></g>`,
		"fallback": "fmicon:terminal-broken",
	});
}

export default Component;
