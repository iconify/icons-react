import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e8edz9b9t.css';
import '../../css/l/lywhrp4mm.css';
import '../../css/s/sdfjzjc5l.css';
import '../../css/z/z2-944b9i.css';
import '../../css/r/r22fadzjb.css';
import '../../css/l/lxln79w7n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="e8edz9b9t"/><path class="lywhrp4mm"/><path class="sdfjzjc5l"/><path class="z2-944b9i"/><path class="r22fadzjb"/><path class="lxln79w7n"/></g>`,
		"fallback": "kubai-line:calendar-minus",
	});
}

export default Component;
