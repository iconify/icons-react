import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l3n6zudtz.css';
import '../../css/b/bpni2ysen.css';
import '../../css/j/j2afv0vtl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l3n6zudtz"/><path class="bpni2ysen"/><path class="j2afv0vtl"/></g>`,
		"fallback": "fmicon:document-like-twotone",
	});
}

export default Component;
