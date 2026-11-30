import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/q/ql9w4rbqj.css';
import '../../css/c/c-xjqg92t.css';
import '../../css/w/wj-sklbxy.css';
import '../../css/i/ijrtv7bgq.css';
import '../../css/a/apiw5qbyf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ql9w4rbqj"/><path class="c-xjqg92t"/><path class="wj-sklbxy"/><path class="ijrtv7bgq"/><path class="apiw5qbyf"/></g>`,
		"fallback": "kineticons:database-check-duotone",
	});
}

export default Component;
