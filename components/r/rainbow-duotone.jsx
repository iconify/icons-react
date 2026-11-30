import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rbkcz3bez.css';
import '../../css/x/x3s1nbyaq.css';
import '../../css/c/cu2sb0bsy.css';
import '../../css/m/m3iym5-2n.css';
import '../../css/j/ja-d7-b4a.css';
import '../../css/y/yykei3bja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rbkcz3bez"/><path class="x3s1nbyaq"/><path class="cu2sb0bsy"/><path class="m3iym5-2n"/><path class="ja-d7-b4a"/><path class="yykei3bja"/></g>`,
		"fallback": "kineticons:rainbow-duotone",
	});
}

export default Component;
