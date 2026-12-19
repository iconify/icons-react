import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c12lieb5b.css';
import '../../css/z/z6nxt7brb.css';
import '../../css/v/v29mq_bzi.css';
import '../../css/u/uubu8jdxw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c12lieb5b"/><path class="z6nxt7brb"/><path class="v29mq_bzi"/><path class="uubu8jdxw"/></g>`,
		"fallback": "fmicon:card",
	});
}

export default Component;
