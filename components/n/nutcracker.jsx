import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/odugac55m.css';
import '../../css/z/znkuk125a.css';
import '../../css/w/wo6ozbb-l.css';
import '../../css/c/ci-74n2wv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="odugac55m"/><circle class="znkuk125a"/><circle class="wo6ozbb-l"/><path class="ci-74n2wv"/></g>`,
		"fallback": "withicons:nutcracker",
	});
}

export default Component;
