import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/usarbetdj.css';
import '../../css/a/ap3yzubyb.css';
import '../../css/x/xfa3-ut3p.css';
import '../../css/j/jwn4f8bbo.css';
import '../../css/z/zt7-mu0wl.css';
import '../../css/n/nnjt6sbyf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="usarbetdj"/><path class="ap3yzubyb"/><path class="xfa3-ut3p"/><path class="jwn4f8bbo"/><path class="zt7-mu0wl"/><path class="nnjt6sbyf"/></g>`,
		"fallback": "kineticons:rocket-filled",
	});
}

export default Component;
