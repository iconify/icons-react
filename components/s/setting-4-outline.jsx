import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yrpjgrm6e.css';
import '../../css/a/a1es5ibop.css';
import '../../css/i/iep9dj47r.css';
import '../../css/b/brxuk_bcb.css';
import '../../css/b/b95xy4njo.css';
import '../../css/x/xmn4ncczq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yrpjgrm6e"/><path class="a1es5ibop"/><path class="iep9dj47r"/><path class="brxuk_bcb"/><path class="b95xy4njo"/><path class="xmn4ncczq"/></g>`,
		"fallback": "fmicon:setting-4-outline",
	});
}

export default Component;
