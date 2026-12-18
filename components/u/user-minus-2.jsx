import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/prx551bsr.css';
import '../../css/u/u9cmk3bqt.css';
import '../../css/x/xj34s6hry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="prx551bsr"/><path class="u9cmk3bqt"/><path class="xj34s6hry"/></g>`,
		"fallback": "biskit:user-minus-2",
	});
}

export default Component;
