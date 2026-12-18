import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rjkgki88s.css';
import '../../css/s/s3fgeycus.css';
import '../../css/i/i6g3edcse.css';
import '../../css/z/zybehh0bi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rjkgki88s"/><circle class="s3fgeycus"/><path class="i6g3edcse"/><path class="zybehh0bi"/></g>`,
		"fallback": "nodo:tactics-board",
	});
}

export default Component;
