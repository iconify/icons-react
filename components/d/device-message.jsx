import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hhxxc-b6z.css';
import '../../css/a/abvaqrb3a.css';
import '../../css/q/qq-n27b1p.css';
import '../../css/f/f-z0b8zni.css';
import '../../css/c/cq0szbq-m.css';
import '../../css/p/pg7hrhb4t.css';
import '../../css/m/m4rm26b0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hhxxc-b6z"/><path class="abvaqrb3a"/><path class="qq-n27b1p"/><path class="f-z0b8zni"/><path class="cq0szbq-m"/><path class="pg7hrhb4t"/><path class="m4rm26b0s"/></g>`,
		"fallback": "fmicon:device-message",
	});
}

export default Component;
