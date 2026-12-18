import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c_f2dk_gi.css';
import '../../css/q/qad-c4bhc.css';
import '../../css/w/wyswgr21q.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c_f2dk_gi"/><path class="qad-c4bhc"/><path class="wyswgr21q"/><path class="rsrhfac5n"/></g>`,
		"fallback": "biskit:image-off",
	});
}

export default Component;
