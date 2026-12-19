import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/go54iowvh.css';
import '../../css/y/yppyfd1zk.css';
import '../../css/j/jz82dubgy.css';
import '../../css/r/r-k297bva.css';
import '../../css/m/mi0o35b5a.css';
import '../../css/d/d93x25iel.css';
import '../../css/j/jth48pbly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="go54iowvh"/><path class="yppyfd1zk"/><path class="jz82dubgy"/><path class="r-k297bva"/><path class="mi0o35b5a"/><path class="d93x25iel"/><path class="jth48pbly"/></g>`,
		"fallback": "fmicon:grid-lock-bulk",
	});
}

export default Component;
