import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q8gjpwe1t.css';
import '../../css/c/cllzgtbgp.css';
import '../../css/b/b35b58bwk.css';
import '../../css/a/a3tbjqddt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q8gjpwe1t"/><path class="cllzgtbgp"/><circle class="b35b58bwk"/><circle class="a3tbjqddt"/></g>`,
		"fallback": "nodo:shark",
	});
}

export default Component;
