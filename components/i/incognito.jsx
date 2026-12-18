import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f5lj0l77k.css';
import '../../css/n/nvzsedc-r.css';
import '../../css/g/ge6a7ubll.css';
import '../../css/d/dgeea4hir.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f5lj0l77k"/><line x1="2.75" x2="21.25" y1="10.5" y2="10.5"/><circle class="nvzsedc-r"/><circle class="ge6a7ubll"/><path class="dgeea4hir"/></g>`,
		"fallback": "nodo:incognito",
	});
}

export default Component;
