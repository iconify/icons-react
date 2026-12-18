import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pv8jb9byl.css';
import '../../css/o/og69p5b5f.css';
import '../../css/r/rbcxy1rao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="pv8jb9byl"/><line x1="3" x2="14" y1="13.5" y2="13.5"/><path class="og69p5b5f"/><path class="rbcxy1rao"/></g>`,
		"fallback": "nodo:window-stack",
	});
}

export default Component;
