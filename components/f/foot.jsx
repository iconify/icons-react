import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qgp-j1r4b.css';
import '../../css/a/axua6abfo.css';
import '../../css/s/sj92qm0er.css';
import '../../css/x/xwc3--frs.css';
import '../../css/o/o1jppzdgm.css';
import '../../css/g/gsyn7b42b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qgp-j1r4b"/><circle class="axua6abfo"/><circle class="sj92qm0er"/><circle class="xwc3--frs"/><circle class="o1jppzdgm"/><circle class="gsyn7b42b"/></g>`,
		"fallback": "nodo:foot",
	});
}

export default Component;
