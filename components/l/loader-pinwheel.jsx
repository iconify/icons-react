import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/ajxg04ild.css';
import '../../css/j/jn_prz-mq.css';
import '../../css/r/r7ca7ibon.css';
import '../../css/b/btjixsaki.css';
import '../../css/l/lkcyr1xtc.css';
import '../../css/n/npzegwfsb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ajxg04ild wm-shadow"/><path class="jn_prz-mq"/><path class="r7ca7ibon"/><path class="btjixsaki"/><path class="lkcyr1xtc"/><path class="npzegwfsb"/></g>`,
		"fallback": "withicons-retro:loader-pinwheel",
	});
}

export default Component;
