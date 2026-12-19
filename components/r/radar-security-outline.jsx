import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aby2gllyw.css';
import '../../css/z/zra9jxbys.css';
import '../../css/j/j13nujytb.css';
import '../../css/h/h1c0uccju.css';
import '../../css/x/xv8sk-5oc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="aby2gllyw"/><path class="zra9jxbys"/><path class="j13nujytb"/><path class="h1c0uccju"/><path class="xv8sk-5oc"/></g>`,
		"fallback": "fmicon:radar-security-outline",
	});
}

export default Component;
