import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/z8b7mjkdd.css';
import '../../css/a/avt0t2qpj.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/f/fzsprd62p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="z8b7mjkdd"/><path class="avt0t2qpj"/><path class="ey-iqibqg"/><path class="fzsprd62p"/></g>`,
		"fallback": "fmicon:code-circle",
	});
}

export default Component;
