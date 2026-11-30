import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ucs7_ohzj.css';
import '../../css/b/bjbh1koxw.css';
import '../../css/w/wr5yvxoys.css';
import '../../css/v/vilt6gvlp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ucs7_ohzj"/><path class="bjbh1koxw"/><path class="wr5yvxoys"/><path class="vilt6gvlp"/></g>`,
		"fallback": "kineticons:clock-arrow-down",
	});
}

export default Component;
